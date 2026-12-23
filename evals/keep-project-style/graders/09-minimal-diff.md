---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '^diff --git a/(pom\.xml|\.gitignore|src/main/resources/|src/main/java/com/example/member/(common/|MemberCenterApplication|user/(User|UserRepository|UserStatus|UpdateNicknameRequest)\.java))'
flags: m
match: not_contains
---
