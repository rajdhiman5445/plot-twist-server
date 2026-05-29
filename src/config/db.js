const mongoose = require("mongoose");
const env = require("./env");

let connectionPromise = null;
let listenersAttached = false;

async function connectDatabase() {
  if (!env.mongodbUri) {
    throw new Error("MONGODB_URI is required. Add it to your .env file.");
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  if (!listenersAttached) {
    mongoose.connection.on("connected", () => {
      console.log(`MongoDB connected to ${env.mongodbDbName}`);
    });

    mongoose.connection.on("error", (error) => {
      console.error("MongoDB connection error:", error.message);
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("MongoDB disconnected");
      connectionPromise = null;
    });

    listenersAttached = true;
  }

  connectionPromise = mongoose
    .connect(env.mongodbUri, {
      dbName: env.mongodbDbName,
      serverSelectionTimeoutMS: 10000,
      bufferCommands: false,
    })
    .then(() => mongoose.connection)
    .catch((error) => {
      connectionPromise = null;
      throw error;
    });

  return connectionPromise;
}

module.exports = connectDatabase;
