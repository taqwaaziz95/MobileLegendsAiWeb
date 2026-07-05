const path = require("path");

module.exports = {
  port: process.env.PORT || 3001,
  dataDir: path.resolve(__dirname, "../../data"),
  cors: {
    origin: process.env.CORS_ORIGIN || "*",
  },
};
