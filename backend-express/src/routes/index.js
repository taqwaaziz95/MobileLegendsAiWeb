const { Router } = require("express");
const heroRoutes = require("./heroRoutes");
const itemRoutes = require("./itemRoutes");
const emblemRoutes = require("./emblemRoutes");

const router = Router();

router.use("/heroes", heroRoutes);
router.use("/items", itemRoutes);
router.use("/emblems", emblemRoutes);

module.exports = router;
