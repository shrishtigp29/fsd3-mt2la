

const express = require("express");
const router = express.Router();

const {
  getComplaints,
  getComplaintById,
  createComplaint,
  updateComplaint,
  deleteComplaint,
  getDashboard,
} = require("../controllers/complaint.controller");

// Dashboard
router.get("/dashboard", getDashboard);

// CRUD operations
router.get("/", getComplaints);
router.get("/:id", getComplaintById);
router.post("/", createComplaint);
router.put("/:id", updateComplaint);
router.delete("/:id", deleteComplaint);

module.exports = router;
