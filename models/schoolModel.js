const db = require("../db");

const School = {
  getAll: (callback) => {
    db.query("SELECT * FROM schools", callback);
  },
  getById: (id, callback) => {
    db.query("SELECT * FROM schools WHERE id = ?", [id], callback);
  },
  create: (data, callback) => {
    db.query("INSERT INTO schools (name, latitude, longitude) VALUES (?, ?, ?)", 
      [data.name, data.latitude, data.longitude], callback);
  },
  update: (id, data, callback) => {
    db.query("UPDATE schools SET name=?, latitude=?, longitude=? WHERE id=?", 
      [data.name, data.latitude, data.longitude, id], callback);
  },
  delete: (id, callback) => {
    db.query("DELETE FROM schools WHERE id=?", [id], callback);
  }
};

module.exports = School;
