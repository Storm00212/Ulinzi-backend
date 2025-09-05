const { ObjectId } = require("mongodb");
const { getCounsellingCollection } = require("../models/counsellingModel");

const startSession = async (req, res) => {
  try {
    const sessions = getCounsellingCollection();
    const session = { userId: new ObjectId(req.user.id), startedAt: new Date(), notes: [], active: true };
    const result = await sessions.insertOne(session);
    res.status(201).json({ ...session, _id: result.insertedId });
  } catch {
    res.status(500).json({ error: "Failed to start session" });
  }
};

const appendNote = async (req, res) => {
  try {
    const sessions = getCounsellingCollection();
    const result = await sessions.findOneAndUpdate(
      { _id: new ObjectId(req.params.id), active: true },
      { $push: { notes: { text: req.body.text, timestamp: new Date() } } },
      { returnDocument: "after" }
    );
    if (!result.value) return res.status(404).json({ error: "Session not found" });
    res.json(result.value);
  } catch {
    res.status(500).json({ error: "Failed to append note" });
  }
};

const closeSession = async (req, res) => {
  try {
    const sessions = getCounsellingCollection();
    const result = await sessions.findOneAndUpdate(
      { _id: new ObjectId(req.params.id) },
      { $set: { active: false, closedAt: new Date() } },
      { returnDocument: "after" }
    );
    res.json(result.value);
  } catch {
    res.status(500).json({ error: "Failed to close session" });
  }
};

module.exports = { startSession, appendNote, closeSession };
