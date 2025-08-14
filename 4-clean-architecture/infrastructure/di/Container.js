const UserRepository = require("../repositories/UserRepository");
const EmailService = require("../services/EmailService");
const RegisterUserUseCase = require("../../application/use-cases/RegisterUserUseCase");
const GetUserByIdUseCase = require("../../application/use-cases/GetUserByIdUseCase");
const UserController = require("../controllers/UserController");
const ExpressApp = require("../web/ExpressApp");

class Container {
  constructor() {
    this.instances = new Map();
  }

  register(key, factory) {
    this.instances.set(key, factory);
  }

  resolve(key) {
    if (!this.instances.has(key)) {
      throw new Error(`Dependency ${key} not registered`);
    }

    const factory = this.instances.get(key);
    return factory(this);
  }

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

function configureContainer() {
  const container = new Container();

  // Infrastructure layer
  container.register("UserRepository", () => new UserRepository());
  container.register("EmailService", () => new EmailService());

  // Application layer
  container.register("RegisterUserUseCase", (container) => {
    const userRepository = container.resolve("UserRepository");
    const emailService = container.resolve("EmailService");
    return new RegisterUserUseCase(userRepository, emailService);
  });

  container.register("GetUserByIdUseCase", (container) => {
    const userRepository = container.resolve("UserRepository");
    return new GetUserByIdUseCase(userRepository);
  });

  container.register("UserController", (container) => {
    const registerUserUseCase = container.resolve("RegisterUserUseCase");
    const getUserByIdUseCase = container.resolve("GetUserByIdUseCase");
    return new UserController(registerUserUseCase, getUserByIdUseCase);
  });

  // Infrastructure layer - Web
  container.register("ExpressApp", (container) => {
    const userController = container.resolve("UserController");
    return new ExpressApp(userController);
  });

  return container;
}

module.exports = { Container, configureContainer };
