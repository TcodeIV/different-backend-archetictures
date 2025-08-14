const { MongoClient, ObjectId } = require("mongodb");
const IUserRepository = require("../interfaces/IUserRepository");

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

  async findUserByEmail(email) {
    return await this.db.collection("users").findOne({ email });
  }

  async createUser(userData) {
    return await this.db.collection("users").insertOne(userData);
  }

  async updateUser(userId, updateData) {
    return await this.db
      .collection("users")
      .updateOne({ _id: userId }, { $set: updateData });
  }

  async findUserById(id) {
    return await this.db.collection("users").findOne({ _id: new ObjectId(id) });
  }
}

module.exports = UserRepository;
