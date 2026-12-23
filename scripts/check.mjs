// 检查文档链接、SKILL.md 头部信息和评测用例的格式。用法：node scripts/check.mjs
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const read = (path) => readFileSync(path, 'utf8').replaceAll('\r\n', '\n');
const fail = (path, message) => errors.push(`${relative(root, path)}: ${message}`);

function listFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (['.git', 'node_modules', 'results'].includes(entry.name)) return [];
    const path = join(dir, entry.name);
    return entry.isDirectory() ? listFiles(path) : [path];
  });
}

// 只解析本仓库用到的写法：顶层的“键: 值”，值可以带引号
function parseFrontmatter(path) {
  const match = read(path).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    fail(path, '缺少 frontmatter');
    return { fields: {}, body: '' };
  }
  const fields = {};
  for (const line of match[1].split('\n')) {
    const pair = line.match(/^([\w-]+):\s*(.*)$/);
    if (!pair) continue;
    const [, key, raw] = pair;
    if (raw.startsWith("'")) fields[key] = raw.slice(1, -1).replaceAll("''", "'");
    else if (raw.startsWith('"')) fields[key] = JSON.parse(raw);
    else fields[key] = raw;
  }
  return { fields, body: match[2].trim() };
}

function checkLinks(path) {
  for (const [, target] of read(path).matchAll(/\]\((?!https?:|#)([^)#\s]+)[^)]*\)/g)) {
    if (!existsSync(join(dirname(path), target))) fail(path, `链接的文件不存在：${target}`);
  }
}

function checkSkill() {
  const path = join(root, 'SKILL.md');
  const { fields } = parseFrontmatter(path);
  const plugin = JSON.parse(read(join(root, '.claude-plugin/plugin.json')));
  if (fields.name !== plugin.name) fail(path, 'name 与 plugin.json 不一致');
  if (!fields.description) fail(path, '缺少 description');
  if (fields.description?.length > 1024) fail(path, 'description 超过 1024 个字符');
}

function checkPattern(path, pattern, flags = '') {
  try {
    new RegExp(pattern, flags);
  } catch (error) {
    fail(path, `正则无效：${error.message}`);
  }
}

function checkGrader(path) {
  const { fields, body } = parseFrontmatter(path);
  if (fields.type === 'regex') {
    if (!fields.pattern) return fail(path, '缺少 pattern');
    if (!fields.target) fail(path, '缺少 target');
    checkPattern(path, fields.pattern, fields.flags);
    if (fields.flags?.includes('m') && fields.match !== 'not_contains' && fields.pattern.includes('(?!')) {
      fail(path, 'm 标志和 (?! 一起用时，检查可能永远通过');
    }
  } else if (fields.type === 'tool_used') {
    if (!fields.tool) fail(path, '缺少 tool');
    if (fields.input_match) checkPattern(path, fields.input_match);
  } else if (fields.type === 'llm') {
    if (!fields.focus || fields.focus === 'trace') fail(path, 'focus 要指向文件或 last_message');
    if (!/^PASS：[\s\S]+\nFAIL：/.test(body)) fail(path, '要写明 PASS 和 FAIL 的条件');
  } else {
    fail(path, `未知的 type：${fields.type}`);
  }
}

function checkCases() {
  const evals = join(root, 'evals');
  for (const entry of readdirSync(evals, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === 'results') continue;
    const dir = join(evals, entry.name);
    const prompt = join(dir, 'prompt.md');
    if (!existsSync(prompt)) {
      fail(dir, '缺少 prompt.md');
      continue;
    }
    if (!parseFrontmatter(prompt).body) fail(prompt, '缺少提示词');
    if (!read(join(dir, 'case.yaml')).includes(`\nname: ${entry.name}\n`)) fail(dir, 'case.yaml 的 name 与目录名不一致');

    const graders = readdirSync(join(dir, 'graders'));
    for (const name of ['00-evidence-collected.md', '00-skill-used.md']) {
      if (!graders.includes(name)) fail(dir, `缺少检查项 ${name}`);
    }
    for (const name of graders) {
      const path = join(dir, 'graders', name);
      checkGrader(path);
      const file = read(path).match(/path: (eval-[\w-]+\.txt)/)?.[1];
      if (file && !read(prompt).includes(`> ${file}`)) fail(path, `prompt.md 没有生成 ${file}`);
    }
  }
}

listFiles(root).filter((path) => path.endsWith('.md')).forEach(checkLinks);
checkSkill();
checkCases();

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('检查通过');
