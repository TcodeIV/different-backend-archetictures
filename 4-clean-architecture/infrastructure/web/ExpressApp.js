const express = require("express");

class ExpressApp {
  constructor(userController) {
    this.app = express();
    this.userController = userController;
    this.setupMiddleware();
    this.setupRoutes();
  }

  setupMiddleware() {
    this.app.use(express.json());
  }

  setupRoutes() {
    this.app.post("/api/register", (req, res) => {
      this.userController.registerUser(req, res);
    });

    this.app.get("/api/users/:id", (req, res) => {
      this.userController.getUserById(req, res);
    });
  }

  start(port = 3000) {
    this.app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  }
}

module.exports = ExpressApp;
