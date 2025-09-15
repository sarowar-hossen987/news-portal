const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

//Routes
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

const newsRoutes = require("./routes/news");
app.use("/api/news", newsRoutes);

const userRoutes = require("./routes/user");
app.use("/api/users", userRoutes);

const contactRoutes = require("./routes/contact");
app.use("/api/contact", contactRoutes);


// Root route
app.get("/", (req, res) => {
  res.send("News Portal Backend is running...");
});

// MongoDB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch(err => console.error(err));
