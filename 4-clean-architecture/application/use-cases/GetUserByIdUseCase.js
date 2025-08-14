const UserResponseDto = require("../dto/UserResponseDto");

class GetUserByIdUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(userId) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    return UserResponseDto.fromUser(user);
  }
}

module.exports = GetUserByIdUseCase;
