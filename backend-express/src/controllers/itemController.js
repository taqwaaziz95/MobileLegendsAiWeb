const Item = require("../models/Item");

exports.getItems = (req, res, next) => {
  try {
    const { search, category, page, limit } = req.query;

    const result = Item.findAll({
      search: search || "",
      category: category || "",
      page: parseInt(page, 10) || 1,
      limit: Math.min(parseInt(limit, 10) || 50, 300),
    });

    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.getItemById = (req, res, next) => {
  try {
    const item = Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }

    res.json(item);
  } catch (err) {
    next(err);
  }
};

exports.getCategories = (_req, res, next) => {
  try {
    res.json({ data: Item.getCategories() });
  } catch (err) {
    next(err);
  }
};
