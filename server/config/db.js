const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      throw new Error("MONGO_URI is missing");
    }

    console.log("MongoDB URI exists:", Boolean(mongoURI));
    console.log("MongoDB URI starts correctly:",
      mongoURI.startsWith("mongodb://") ||
      mongoURI.startsWith("mongodb+srv://")
    );

    const parsedURI = new URL(mongoURI);

    console.log("MongoDB username:", parsedURI.username);
    console.log("MongoDB hostname:", parsedURI.hostname);
    console.log("Database authentication source:",
      parsedURI.searchParams.get("authSource")
    );

    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 15000
    });

    console.log("MongoDB Connected Successfully!");

  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    throw error;
  }
};

module.exports = connectDB;