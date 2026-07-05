const Emblem = require("../models/Emblem");

exports.getEmblems = (_req, res, next) => {
  try {
    const result = Emblem.findAll();
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.getEmblemById = (req, res, next) => {
  try {
    const emblem = Emblem.findById(req.params.id);

    if (!emblem) {
      return res.status(404).json({ error: "Emblem not found" });
    }

    res.json(emblem);
  } catch (err) {
    next(err);
  }
};
