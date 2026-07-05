const { loadData } = require("../utils/dataLoader");

const DATA_FILE = "item-meta-final.json";

class Item {
  /**
   * Get all items with optional filtering and pagination.
   * @param {object} options
   * @param {string} [options.search]
   * @param {string} [options.category]
   * @param {number} [options.page=1]
   * @param {number} [options.limit=50]
   * @returns {{ data: object[], meta: { total: number, page: number, limit: number } }}
   */
  static findAll({ search = "", category = "", page = 1, limit = 50 } = {}) {
    const raw = loadData(DATA_FILE);
    let items = raw.data;

    if (search) {
      const q = search.toLowerCase();
      items = items.filter((i) => i.item_name.toLowerCase().includes(q));
    }
    if (category) {
      const c = category.toLowerCase();
      items = items.filter((i) =>
        (i.item_category || "").toLowerCase().includes(c)
      );
    }

    const total = items.length;
    const start = (page - 1) * limit;
    const paged = items.slice(start, start + limit);

    return { data: paged, meta: { total, page, limit } };
  }

  /**
   * Find a single item by its id (e.g. "a001").
   * @param {string} id
   * @returns {object|null}
   */
  static findById(id) {
    const raw = loadData(DATA_FILE);
    return raw.data.find((i) => i.id === id) || null;
  }

  /**
   * Get available categories from the dataset.
   * @returns {string[]}
   */
  static getCategories() {
    const raw = loadData(DATA_FILE);
    const cats = new Set();
    raw.data.forEach((i) => {
      if (i.item_category) cats.add(i.item_category);
    });
    return [...cats].sort();
  }
}

module.exports = Item;
