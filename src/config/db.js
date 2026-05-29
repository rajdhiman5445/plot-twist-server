const mongoose = require("mongoose");
const env = require("./env");

async function connectDatabase() {
  if (!env.mongodbUri) {
    throw new Error("MONGODB_URI is required. Add it to your .env file.");
  }

  mongoose.connection.on("connected", () => {
    console.log("MongoDB connected");
  });

  mongoose.connection.on("error", (error) => {
    console.error("MongoDB connection error:", error.message);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB disconnected");
  });

  await mongoose.connect(env.mongodbUri, {
    dbName: env.mongodbDbName,
  });
}

module.exports = connectDatabase;
