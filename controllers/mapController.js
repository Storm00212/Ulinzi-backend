const { ObjectId } = require("mongodb");
const { getMapsCollection } = require("../models/mapModel");

const reportUnsafe = async (req, res) => {
  try {
    const maps = getMapsCollection();
    const report = {
      userId: new ObjectId(req.user.id),
      location: req.body.location,
      description: req.body.description,
      createdAt: new Date(),
    };
    const result = await maps.insertOne(report);
    res.status(201).json({ ...report, _id: result.insertedId });
  } catch {
    res.status(500).json({ error: "Failed to submit report" });
  }
};

const getReports = async (req, res) => {
  try {
    const maps = getMapsCollection();
    const reports = await maps.find({}).toArray();
    res.json(reports);
  } catch {
    res.status(500).json({ error: "Failed to fetch reports" });
  }
};

module.exports = { reportUnsafe, getReports };
