const { MongoClient, ObjectId } = require("mongodb");
const IUserRepository = require("../../domain/repositories/IUserRepository");
const User = require("../../domain/entities/User");

class UserRepository extends IUserRepository {
  constructor() {
    super();
    this.db = null;
    this.connectDB();
  }

  async connectDB() {
    try {
      const client = new MongoClient("mongodb://localhost:27017");
      await client.connect();
      this.db = client.db("userapp");
      console.log("Connected to MongoDB");
    } catch (error) {
      console.error("Database connection failed:", error);
    }
  }

  async findByEmail(email) {
    const userData = await this.db.collection("users").findOne({ email });
    if (!userData) return null;

    return this.mapToUser(userData);
  }

  async save(user) {
    const userData = this.mapToData(user);
    const result = await this.db.collection("users").insertOne(userData);

    // Set the ID from the database
    user.id = result.insertedId.toString();
    return user;
  }

  async findById(id) {
    const userData = await this.db
      .collection("users")
      .findOne({ _id: new ObjectId(id) });
    if (!userData) return null;

    return this.mapToUser(userData);
  }

  async update(user) {
    const userData = this.mapToData(user);
    await this.db
      .collection("users")
      .updateOne({ _id: new ObjectId(user.id) }, { $set: userData });
    return user;
  }

  // Mapping methods
  mapToUser(userData) {
    return new User(
      userData._id.toString(),
      userData.email,
      userData.password,
      userData.createdAt,
      userData.status
    );
  }

  mapToData(user) {
    return {
      email: user.email,
      password: user.hashedPassword,
      createdAt: user.createdAt,
      status: user.status,
      lastLogin: user.lastLogin,
      profile: user.profile,
    };
  }
}

module.exports = UserRepository;
