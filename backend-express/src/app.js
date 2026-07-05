const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const config = require("./config");
const routes = require("./routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// --------------- Middleware ---------------
app.use(cors(config.cors));
app.use(morgan("dev"));
app.use(express.json());

// --------------- Routes ---------------
app.get("/", (_req, res) => {
  res.json({
    name: "MLBB API",
    version: "1.0.0",
    endpoints: {
      heroes: "/api/heroes",
      items: "/api/items",
      emblems: "/api/emblems",
    },
  });
});

app.use("/api", routes);

// --------------- Error handling ---------------
app.use(errorHandler);

module.exports = app;
