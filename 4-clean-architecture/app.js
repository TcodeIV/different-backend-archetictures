const { configureContainer } = require("./infrastructure/di/Container");

// Configure dependency injection container
const container = configureContainer();

// Get Express app instance from container
const expressApp = container.resolve("ExpressApp");

// Start the application
const PORT = process.env.PORT || 3000;
expressApp.start(PORT);
