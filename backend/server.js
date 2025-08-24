const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const itemsRoutes = require("./routes/items");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// Routes
app.use("/api/items", itemsRoutes);

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/itemsDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error(err));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
