require("dotenv").config();
require("./config/init-db");

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

require("./config/db");

app.use("/api/auth", require("./routes/auth"));
app.use("/api/doctors", require("./routes/doctor"));
app.use("/api/departments", require("./routes/departments"));
app.use("/api/appointments", require("./routes/appointment"));

app.get("/", (req, res) => {
  res.send("Hospital Management API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
