import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import countriesRoutes from "./routes/countriesRoutes.js";
import errorHandler  from "./middlewares/errorHandler.js";
import { fetchCountries } from "./services/externalFetch.js";
import connectDB from "./db/connectDB.js";



dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

try {
  await connectDB();
  
  // Only set up routes after DB connection is confirmed
  app.use("/", countriesRoutes);
  
  // Status route with DB state
  app.get("/", (req, res) => {
    res.json({ 
      status: "API running",
      dbState: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected"
    });
  });
} catch (error) {
  console.error("Failed to start server:", error);
  process.exit(1);
}

// Status route
app.get("/", (req, res) => {
  res.json({ status: "API running" });
});

// Error handler middleware
app.use(errorHandler);

// ✅ Connect DB before starting server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});


// mongoose
//   .connect(MONGO_URI)
//   .then(() => {
//     console.log("✅ MongoDB connected successfully");
//     app.listen(PORT, () => {
//       console.log(`🚀 Server running on http://localhost:${PORT}`);
//     });
//   })
//   .catch((err) => {
//     console.error("❌ MongoDB connection error:", err.message);
//     process.exit(1);
//   });
// import express from "express";
// import connectDB from "./db/connectDB.js";
// import  refreshCountries  from "./controllers/countriesController.js";

// const app = express();

// await connectDB();

// app.get("/refresh", refreshCountries);

// app.use((err, req, res, next) => {
//   console.error("🔥 Error middleware:", err);
//   res.status(500).json({ error: err.message });
// });

// app.listen(3000, () => console.log("🚀 Server started on port 3000"));
