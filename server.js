const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const schoolRoutes = require("./routes/schoolRoutes");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api", schoolRoutes);

app.listen(4000, () => {
  console.log("🚀 Server running on http://localhost:4000");
});
