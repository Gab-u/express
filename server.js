const express = require("express");
const router = express.Router();
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();

// middleware
app.use(express.json());

// connect to database
connectDB();

// routes
app.use("/employees", require("./routes/employeeRoute"));

// default route
app.get("/", (req, res) => {
    res.send("Welcome to the Employee Management API");
});

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});