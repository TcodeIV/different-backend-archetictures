const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");

const app = express();
app.use(express.json());

// Global variables - everything mixed together
let db;
const JWT_SECRET = "your-secret-key";

// Email configuration mixed with business logic
const transporter = nodemailer.createTransporter({
  service: "gmail",
  auth: {
    user: "your-email@gmail.com",
    pass: "your-app-password",
  },
});

// Database connection mixed with business logic
async function connectDB() {
  try {
    const client = new MongoClient("mongodb://localhost:27017");
    await client.connect();
    db = client.db("userapp");
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Database connection failed:", error);
  }
}

// Registration endpoint - everything in one place
app.post("/api/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation mixed with business logic
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    if (!email.includes("@")) {
      return res.status(400).json({ error: "Invalid email format" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ error: "Password must be at least 6 characters" });
    }

    // Check if user already exists mixed with business logic
    const existingUser = await db.collection("users").findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    // Hash password mixed with business logic
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user object mixed with business logic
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

    // Insert user into database mixed with business logic
    const result = await db.collection("users").insertOne(userData);

    // Send welcome email mixed with business logic
    const emailContent = `
            Welcome to our platform!
            
            Thank you for registering with us.
            
            Account Details:
            Email: ${email}
            Registration Date: ${new Date().toISOString()}
            Account Status: Active
            
            You can now log in to your account and start using our services.
            
            Best regards,
            The Team
        `;

    const mailOptions = {
      from: "your-email@gmail.com",
      to: email,
      subject: "Welcome to Our Platform!",
      text: emailContent,
    };

    await transporter.sendMail(mailOptions);

    // Update user with email sent status mixed with business logic
    await db.collection("users").updateOne(
      { _id: result.insertedId },
      {
        $set: {
          "profile.welcomeEmailSent": true,
          "profile.welcomeEmailSentAt": new Date(),
        },
      }
    );

    res.status(201).json({
      message: "User registered successfully",
      userId: result.insertedId,
      email: email,
      emailSent: true,
      registrationDate: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get user by ID endpoint mixed with business logic
app.get("/api/users/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const user = await db
      .collection("users")
      .findOne({ _id: new ObjectId(id) });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Remove password from response mixed with business logic
    const { password, ...userWithoutPassword } = user;

    res.json({
      user: userWithoutPassword,
      message: "User retrieved successfully",
    });
  } catch (error) {
    console.error("User retrieval error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
