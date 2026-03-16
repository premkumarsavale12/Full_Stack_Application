// server.js
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const medicineRoutes = require("./route/medicineRoutes");

const app = express();


connectDB();

app.use(cors());
app.use(express.json());


app.use("/api/medicines", medicineRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));