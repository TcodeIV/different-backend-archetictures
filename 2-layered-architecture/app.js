const express = require("express");
const UserController = require("./controllers/UserController");

const app = express();
app.use(express.json());

// Global variables
const JWT_SECRET = "your-secret-key";

// Create controller instance
const userController = new UserController();

// Routes
app.post("/api/register", (req, res) => {
  userController.registerUser(req, res);
});

app.get("/api/users/:id", (req, res) => {
  userController.getUserById(req, res);
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
