const { loadData } = require("../utils/dataLoader");

const DATA_FILE = "emblem-meta-final.json";

class Emblem {
  /**
   * Get all emblems.
   * @returns {{ data: object[] }}
   */
  static findAll() {
    const raw = loadData(DATA_FILE);
    return { data: raw.data };
  }

  /**
   * Find a single emblem by id or role name.
   * @param {string} identifier - Emblem id (e.g. "001") or role (e.g. "tank")
   * @returns {object|null}
   */
  static findById(identifier) {
    const raw = loadData(DATA_FILE);
    const q = identifier.toLowerCase();
    return (
      raw.data.find(
        (e) => e.id === identifier || e.emblem_role.toLowerCase() === q
      ) || null
    );
  }
}

module.exports = Emblem;
