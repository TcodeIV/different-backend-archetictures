class IUserRepository {
  async findUserByEmail(email) {
    throw new Error("Method not implemented");
  }

  async createUser(userData) {
    throw new Error("Method not implemented");
  }

  async updateUser(userId, updateData) {
    throw new Error("Method not implemented");
  }

  async findUserById(id) {
    throw new Error("Method not implemented");
  }
}

module.exports = IUserRepository;
