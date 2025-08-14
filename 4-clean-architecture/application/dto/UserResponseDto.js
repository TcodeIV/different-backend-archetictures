class UserResponseDto {
  constructor(user) {
    this.id = user.id;
    this.email = user.email;
    this.createdAt = user.createdAt;
    this.status = user.status;
    this.profile = user.profile;
  }

  static fromUser(user) {
    return new UserResponseDto(user);
  }

  toJSON() {
    return {
      id: this.id,
      email: this.email,
      createdAt: this.createdAt,
      status: this.status,
      profile: this.profile,
    };
  }
}

module.exports = UserResponseDto;
