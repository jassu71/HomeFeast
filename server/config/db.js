const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      throw new Error("MONGO_URI is missing");
    }

    console.log("MongoDB URI exists:", Boolean(mongoURI));

    await mongoose.connect(mongoURI, {
      dbName: "homefeast",
      serverSelectionTimeoutMS: 15000,
    });

    console.log("MongoDB Connected Successfully!");
    console.log("Connected Database:", mongoose.connection.name);

  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    throw error;
  }
};

module.exports = connectDB;