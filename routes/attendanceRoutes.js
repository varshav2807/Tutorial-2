const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");

// GET
router.get("/", async (req, res) => {
  const data = await Attendance.find();
  res.json(data);
});

// PUT
router.put("/:id", async (req, res) => {
  const updated = await Attendance.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Attendance.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;