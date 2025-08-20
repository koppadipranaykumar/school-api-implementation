const School = require("../models/schoolModel");

exports.getSchools = (req, res) => {
  School.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.getSchool = (req, res) => {
  School.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results[0]);
  });
};

exports.addSchool = (req, res) => {
  const { name, latitude, longitude } = req.body;
  if (!name || !latitude || !longitude) {
    return res.status(400).json({ error: "All fields required" });
  }
  School.create({ name, latitude, longitude }, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "School added successfully", id: results.insertId });
  });
};

exports.updateSchool = (req, res) => {
  const { name, latitude, longitude } = req.body;
  School.update(req.params.id, { name, latitude, longitude }, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "School updated successfully" });
  });
};

exports.deleteSchool = (req, res) => {
  School.delete(req.params.id, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "School deleted successfully" });
  });
};
