const { Router } = require("express");
const heroController = require("../controllers/heroController");

const router = Router();

router.get("/", heroController.getHeroes);
router.get("/roles", heroController.getRoles);
router.get("/lanes", heroController.getLanes);
router.get("/:slug", heroController.getHeroBySlug);

module.exports = router;
