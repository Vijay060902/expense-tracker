const express = require("express");
const cors = require("cors");

require("./database");

const routes = require("./routes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api", routes);

const PORT = 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});