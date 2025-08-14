const bcrypt = require("bcrypt");
const UserRepository = require("../repositories/UserRepository");
const EmailService = require("./EmailService");

class UserService {
  constructor() {
    this.userRepository = new UserRepository();
    this.emailService = new EmailService();
  }

  async registerUser(email, password) {
    // Validation
    if (!email || !password) {
      throw new Error("Email and password are required");
    }

    if (!email.includes("@")) {
      throw new Error("Invalid email format");
    }

    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters");
    }

    // Check if user already exists
    const existingUser = await this.userRepository.findUserByEmail(email);
    if (existingUser) {
      throw new Error("User already exists");
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user object
    const userData = {
      email,
      password: hashedPassword,
      createdAt: new Date(),
      status: "active",
      lastLogin: null,
      profile: {
        emailVerified: false,
        registrationDate: new Date(),
        accountType: "standard",
      },
    };

    // Save user to database
    const result = await this.userRepository.createUser(userData);

    // Send welcome email
    await this.emailService.sendWelcomeEmail(email, new Date().toISOString());

    // Update user with email sent status
    await this.userRepository.updateUser(result.insertedId, {
      "profile.welcomeEmailSent": true,
      "profile.welcomeEmailSentAt": new Date(),
    });

    return {
      userId: result.insertedId,
      email: email,
      emailSent: true,
      registrationDate: new Date().toISOString(),
    };
  }

  async getUserById(id) {
    const user = await this.userRepository.findUserById(id);
    if (!user) {
      throw new Error("User not found");
    }

    // Remove password from response
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}

module.exports = UserService;
