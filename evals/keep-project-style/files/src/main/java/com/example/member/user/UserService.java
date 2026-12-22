package com.example.member.user;

import com.example.member.common.ApiException;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

  private final UserRepository userRepository;

  public UserService(UserRepository userRepository) {
    this.userRepository = userRepository;
  }

  @Transactional(readOnly = true)
  public List<UserResponse> list() {
    return userRepository.findAll().stream()
        .map(UserResponse::from)
        .toList();
  }

  @Transactional
  public UserResponse updateNickname(Long id, String nickname) {
    User user = userRepository.findById(id)
        .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "user not found"));
    user.setNickname(nickname);
    return UserResponse.from(user);
  }
}
