const UserService = require("../services/UserService");

class UserController {
  constructor() {
    this.userService = new UserService();
  }

  async registerUser(req, res) {
    try {
      const { email, password } = req.body;

      const result = await this.userService.registerUser(email, password);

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

      const user = await this.userService.getUserById(id);

      res.json({
        user,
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
