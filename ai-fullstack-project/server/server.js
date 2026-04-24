const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/predict", async (req, res) => {
  try {
    const response = await axios.post("http://localhost:8000/predict", req.body);
    res.json({ prediction: response.data.prediction });
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).send("Server Error");
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});