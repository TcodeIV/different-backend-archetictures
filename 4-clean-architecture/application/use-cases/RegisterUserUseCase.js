const bcrypt = require("bcrypt");
const User = require("../../domain/entities/User");
const RegisterUserDto = require("../dto/RegisterUserDto");

class RegisterUserUseCase {
  constructor(userRepository, emailService) {
    this.userRepository = userRepository;
    this.emailService = emailService;
  }

  async execute(registerUserDto) {
    // Validate input
    registerUserDto.validate();

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(
      registerUserDto.email
    );
    if (existingUser) {
      throw new Error("User already exists");
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(
      registerUserDto.password,
      saltRounds
    );

    // Create user entity
    const user = User.create(registerUserDto.email, hashedPassword);

    // Save user
    const savedUser = await this.userRepository.save(user);

    // Send welcome email
    await this.emailService.sendWelcomeEmail(savedUser);

    // Mark welcome email as sent
    savedUser.markWelcomeEmailAsSent();
    await this.userRepository.update(savedUser);

    return {
      userId: savedUser.id,
      email: savedUser.email,
      emailSent: true,
      registrationDate: savedUser.createdAt.toISOString(),
    };
  }
}

module.exports = RegisterUserUseCase;
