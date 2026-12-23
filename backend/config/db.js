
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("Attempting MongoDB Atlas connection...");

    const connection = await mongoose.connect(
      process.env.MONGODB_URI,
      {
        serverSelectionTimeoutMS: 10000,
      }
    );

    console.log(
      `MongoDB connected successfully: ${connection.connection.host}`
    );
  } catch (error) {
    console.error("MongoDB connection failed!");
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);

if (error.reason && error.reason.servers) {
  error.reason.servers.forEach((server, address) => {
    console.log("\nServer:", address);

    if (server.error) {
      console.log("Underlying error:", server.error.message);
      console.log("Error code:", server.error.code);
    }
  });
}

    process.exit(1);
  }
};

module.exports = connectDB;
