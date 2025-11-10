// import express from "express";
// import mongoose from "mongoose";
// import dotenv from "dotenv";
// import cookieParser from "cookie-parser";
// import cors from "cors";
// import authRoutes from "./routes/auth.js";

// dotenv.config();

// const app = express();

// // Middlewares
// app.use(express.json()); // ⚠️ Must parse JSON
// app.use(cookieParser());
// app.use(
//   cors({
//     origin: "http://localhost:5173", // React frontend URL
//     credentials: true,
//   })
// );

// // Routes
// app.use("/api/auth", authRoutes);

// // Connect MongoDB + start server
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("MongoDB connected");
//     app.listen(process.env.PORT || 5002, () =>
//       console.log(`Server running on port ${process.env.PORT || 5002}`)
//     );
//   })
//   .catch((err) => console.error(err));


import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRoutes from "./routes/auth.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173", // Your React app URL
    credentials: true,
  })
);

// Routes
app.use("/api/auth", authRoutes);

// ✅ Connect to MongoDB (with better options)
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true, // recommended for local MongoDB
  })
  .then(() => {
    console.log("✅ MongoDB connected successfully");
    const PORT = process.env.PORT || 5002;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });
