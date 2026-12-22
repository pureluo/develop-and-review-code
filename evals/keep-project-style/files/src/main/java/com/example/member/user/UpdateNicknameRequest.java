package com.example.member.user;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateNicknameRequest(@NotBlank @Size(max = 50) String nickname) {
}
