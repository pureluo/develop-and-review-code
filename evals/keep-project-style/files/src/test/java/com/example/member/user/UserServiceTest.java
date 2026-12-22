package com.example.member.user;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

import com.example.member.common.ApiException;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

  @Mock
  private UserRepository userRepository;

  @InjectMocks
  private UserService userService;

  @Test
  void updateNicknameChangesNickname() {
    User user = new User("13800000000", "old");
    when(userRepository.findById(1L)).thenReturn(Optional.of(user));

    UserResponse response = userService.updateNickname(1L, "new");

    assertThat(response.nickname()).isEqualTo("new");
  }

  @Test
  void updateNicknameThrowsWhenUserMissing() {
    when(userRepository.findById(1L)).thenReturn(Optional.empty());

    assertThatThrownBy(() -> userService.updateNickname(1L, "new"))
        .isInstanceOf(ApiException.class)
        .hasMessage("user not found");
  }
}
