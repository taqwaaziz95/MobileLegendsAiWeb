const { Router } = require("express");
const emblemController = require("../controllers/emblemController");

const router = Router();

router.get("/", emblemController.getEmblems);
router.get("/:id", emblemController.getEmblemById);

module.exports = router;
