require("dotenv").config();
const express = require("express");
const cors = require("cors");
const authRoute = require("./src/routes/authRoute");
const testRoute = require("./src/routes/testRoute");

const connectDB = require("./src/config/db");

const app = express();

app.use(express.json());
app.use(cors());

connectDB();

app.use("/auth", authRoute);
app.use("/test", testRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});