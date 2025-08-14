const RegisterUserDto = require("../../application/dto/RegisterUserDto");

class UserController {
  constructor(registerUserUseCase, getUserByIdUseCase) {
    this.registerUserUseCase = registerUserUseCase;
    this.getUserByIdUseCase = getUserByIdUseCase;
  }

  async registerUser(req, res) {
    try {
      const registerUserDto = RegisterUserDto.fromRequest(req);
      const result = await this.registerUserUseCase.execute(registerUserDto);

      res.status(201).json({
        message: "User registered successfully",
        ...result,
      });
    } catch (error) {
      console.error("Registration error:", error);

      if (
        error.message.includes("required") ||
        error.message.includes("Invalid") ||
        error.message.includes("already exists")
      ) {
        return res.status(400).json({ error: error.message });
      }

      res.status(500).json({ error: "Internal server error" });
    }
  }

  async getUserById(req, res) {
    try {
      const { id } = req.params;
      const userResponseDto = await this.getUserByIdUseCase.execute(id);

      res.json({
        user: userResponseDto.toJSON(),
        message: "User retrieved successfully",
      });
    } catch (error) {
      console.error("User retrieval error:", error);

      if (error.message === "User not found") {
        return res.status(404).json({ error: error.message });
      }

      res.status(500).json({ error: "Internal server error" });
    }
  }
}

module.exports = UserController;
