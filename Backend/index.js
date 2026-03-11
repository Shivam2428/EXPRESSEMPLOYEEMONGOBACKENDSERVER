require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const employeeRoutes = require("./Routes/EmployeeRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log("DB Error", err));

app.use("/api", employeeRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
