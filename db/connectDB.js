import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not defined in environment variables");
    }
    
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    // Test the connection
    await mongoose.connection.db.admin().ping();
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    console.error("Connection details:", {
      uri: process.env.MONGO_URI ? "Set" : "Not set",
      mongooseState: mongoose.connection.readyState
    });
    throw error; // Let the caller handle the error
  }
};

export default connectDB;
