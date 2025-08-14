const UserRepository = require("../repositories/UserRepository");
const EmailService = require("../services/EmailService");
const UserService = require("../services/UserService");
const UserController = require("../controllers/UserController");

class Container {
  constructor() {
    this.instances = new Map();
  }

  // Register a dependency
  register(key, factory) {
    this.instances.set(key, factory);
  }

  // Resolve a dependency
  resolve(key) {
    if (!this.instances.has(key)) {
      throw new Error(`Dependency ${key} not registered`);
    }

    const factory = this.instances.get(key);
    return factory(this);
  }

  // Get singleton instance
  getSingleton(key) {
    if (!this.singletons) {
      this.singletons = new Map();
    }

    if (!this.singletons.has(key)) {
      this.singletons.set(key, this.resolve(key));
    }

    return this.singletons.get(key);
  }
}

// Configure the container
function configureContainer() {
  const container = new Container();

  // Register dependencies
  container.register("UserRepository", () => new UserRepository());
  container.register("EmailService", () => new EmailService());

  container.register("UserService", (container) => {
    const userRepository = container.resolve("UserRepository");
    const emailService = container.resolve("EmailService");
    return new UserService(userRepository, emailService);
  });

  container.register("UserController", (container) => {
    const userService = container.resolve("UserService");
    return new UserController(userService);
  });

  return container;
}

module.exports = { Container, configureContainer };
