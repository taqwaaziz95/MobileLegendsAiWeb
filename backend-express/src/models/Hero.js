const { loadData } = require("../utils/dataLoader");

const DATA_FILE = "hero-meta-final.json";

class Hero {
  /**
   * Get all heroes with optional filtering and pagination.
   * @param {object} options
   * @param {string} [options.search]
   * @param {string} [options.role]
   * @param {string} [options.lane]
   * @param {number} [options.page=1]
   * @param {number} [options.limit=50]
   * @returns {{ data: object[], meta: { total: number, page: number, limit: number } }}
   */
  static findAll({ search = "", role = "", lane = "", page = 1, limit = 50 } = {}) {
    const raw = loadData(DATA_FILE);
    let heroes = raw.data.filter((h) => h.hero_name !== "None");

    if (search) {
      const q = search.toLowerCase();
      heroes = heroes.filter((h) => h.hero_name.toLowerCase().includes(q));
    }
    if (role) {
      const r = role.toLowerCase();
      heroes = heroes.filter((h) => (h.class || "").toLowerCase().includes(r));
    }
    if (lane) {
      const l = lane.toLowerCase();
      heroes = heroes.filter((h) =>
        (h.laning || []).some((ln) => ln.toLowerCase().includes(l))
      );
    }

    const total = heroes.length;
    const start = (page - 1) * limit;
    const paged = heroes.slice(start, start + limit);

    return { data: paged, meta: { total, page, limit } };
  }

  /**
   * Find a single hero by uid or slug.
   * @param {string} slug
   * @returns {object|null}
   */
  static findBySlug(slug) {
    const raw = loadData(DATA_FILE);
    const s = slug.toLowerCase();
    return (
      raw.data.find(
        (h) =>
          h.uid === s ||
          h.hero_name.toLowerCase().replace(/\s+/g, "-").replace(/'/g, "") === s
      ) || null
    );
  }

  /**
   * Get available roles (classes) from the dataset.
   * @returns {string[]}
   */
  static getRoles() {
    const raw = loadData(DATA_FILE);
    const roles = new Set();
    raw.data.forEach((h) => {
      if (h.class) {
        h.class.split(",").forEach((r) => {
          const trimmed = r.trim();
          if (trimmed) roles.add(trimmed);
        });
      }
    });
    return [...roles].sort();
  }

  /**
   * Get available lanes from the dataset.
   * @returns {string[]}
   */
  static getLanes() {
    const raw = loadData(DATA_FILE);
    const lanes = new Set();
    raw.data.forEach((h) => {
      (h.laning || []).forEach((l) => {
        if (l) lanes.add(l);
      });
    });
    return [...lanes].sort();
  }
}

module.exports = Hero;
