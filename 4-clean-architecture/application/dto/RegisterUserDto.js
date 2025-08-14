class RegisterUserDto {
  constructor(email, password) {
    this.email = email;
    this.password = password;
  }

  static fromRequest(req) {
    const { email, password } = req.body;
    return new RegisterUserDto(email, password);
  }

  validate() {
    if (!this.email || !this.password) {
      throw new Error("Email and password are required");
    }
    return true;
  }
}

module.exports = RegisterUserDto;
