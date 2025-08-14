class User {
  constructor(id, email, hashedPassword, createdAt, status = "active") {
    this.id = id;
    this.email = email;
    this.hashedPassword = hashedPassword;
    this.createdAt = createdAt;
    this.status = status;
    this.lastLogin = null;
    this.profile = {
      emailVerified: false,
      registrationDate: createdAt,
      accountType: "standard",
      welcomeEmailSent: false,
      welcomeEmailSentAt: null,
    };
  }

  // Domain methods - business logic
  markEmailAsVerified() {
    this.profile.emailVerified = true;
  }

  updateLastLogin() {
    this.lastLogin = new Date();
  }

  markWelcomeEmailAsSent() {
    this.profile.welcomeEmailSent = true;
    this.profile.welcomeEmailSentAt = new Date();
  }

  isActive() {
    return this.status === "active";
  }

  isEmailVerified() {
    return this.profile.emailVerified;
  }

  // Domain validation
  static validateEmail(email) {
    if (!email || !email.includes("@")) {
      throw new Error("Invalid email format");
    }
    return true;
  }

  static validatePassword(password) {
    if (!password || password.length < 6) {
      throw new Error("Password must be at least 6 characters");
    }
    return true;
  }

  // Factory method
  static create(email, hashedPassword) {
    User.validateEmail(email);
    User.validatePassword(hashedPassword);

    return new User(
      null, // ID will be set by repository
      email,
      hashedPassword,
      new Date()
    );
  }
}

module.exports = User;
