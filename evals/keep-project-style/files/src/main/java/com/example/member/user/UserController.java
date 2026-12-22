package com.example.member.user;

import com.example.member.common.ApiResponse;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserController {

  private final UserService userService;

  public UserController(UserService userService) {
    this.userService = userService;
  }

  @GetMapping
  public ApiResponse<List<UserResponse>> list() {
    return ApiResponse.ok(userService.list());
  }

  @PutMapping("/{id}/nickname")
  public ApiResponse<UserResponse> updateNickname(
      @PathVariable Long id, @Valid @RequestBody UpdateNicknameRequest request) {
    return ApiResponse.ok(userService.updateNickname(id, request.nickname()));
  }
}
