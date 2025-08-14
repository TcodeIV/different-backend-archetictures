const express = require("express");
const { configureContainer } = require("./di/Container");

const app = express();
app.use(express.json());

// Global variables
const JWT_SECRET = "your-secret-key";

// Configure dependency injection container
const container = configureContainer();

// Get controller instance from container
const userController = container.resolve("UserController");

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
