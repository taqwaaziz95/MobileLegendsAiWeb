const { Router } = require("express");
const itemController = require("../controllers/itemController");

const router = Router();

router.get("/", itemController.getItems);
router.get("/categories", itemController.getCategories);
router.get("/:id", itemController.getItemById);

module.exports = router;
