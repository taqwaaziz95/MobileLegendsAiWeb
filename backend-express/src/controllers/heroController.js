const Hero = require("../models/Hero");

exports.getHeroes = (req, res, next) => {
  try {
    const { search, role, lane, page, limit } = req.query;

    const result = Hero.findAll({
      search: search || "",
      role: role || "",
      lane: lane || "",
      page: parseInt(page, 10) || 1,
      limit: Math.min(parseInt(limit, 10) || 50, 200),
    });

    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.getHeroBySlug = (req, res, next) => {
  try {
    const hero = Hero.findBySlug(req.params.slug);

    if (!hero) {
      return res.status(404).json({ error: "Hero not found" });
    }

    res.json(hero);
  } catch (err) {
    next(err);
  }
};

exports.getRoles = (_req, res, next) => {
  try {
    res.json({ data: Hero.getRoles() });
  } catch (err) {
    next(err);
  }
};

exports.getLanes = (_req, res, next) => {
  try {
    res.json({ data: Hero.getLanes() });
  } catch (err) {
    next(err);
  }
};
