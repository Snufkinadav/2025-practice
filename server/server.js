const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5050;

// 1. Professional CORS setup
// This tells the server: "I trust everyone for now"
app.use(cors());

app.use(express.json());

// 2. Add a "Home" route
// If you go to http://localhost:5000/ (with nothing after it)
app.get("/", (req, res) => {
  res.send("The server is alive at the root!");
});

// 3. Your API route
app.get("/api/status", (req, res) => {
  res.json({
    message: "Backend is online",
    professional: true,
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server listening on port ${PORT}`);
});
