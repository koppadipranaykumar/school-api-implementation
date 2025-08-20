const express = require("express");
const router = express.Router();
const schoolController = require("../controllers/schoolController");

router.get("/schools", schoolController.getSchools);
router.get("/schools/:id", schoolController.getSchool);
router.post("/schools", schoolController.addSchool);
router.put("/schools/:id", schoolController.updateSchool);
router.delete("/schools/:id", schoolController.deleteSchool);

module.exports = router;
