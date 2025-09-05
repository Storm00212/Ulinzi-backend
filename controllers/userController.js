const { ObjectId } = require("mongodb");
const { getUsersCollection } = require("../models/userModel");

// Get user profile (with contacts)
const getProfile = async (req, res) => {
  try {
    const users = getUsersCollection();
    const user = await users.findOne({ _id: new ObjectId(req.user.id) });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (err) {
    console.error("Get profile error:", err);
    res.status(500).json({ error: "Failed to fetch profile" });
  }
};

// Add a single contact
const addContact = async (req, res) => {
  try {
    const users = getUsersCollection();

    // Make sure we have a user ID
    let userId = req.user.id;
    if (!userId) {
      return res.status(400).json({ error: "Missing user ID in token" });
    }

    // Convert to ObjectId safely
    if (ObjectId.isValid(userId)) {
      userId = new ObjectId(userId);
    } else {
      return res.status(400).json({ error: "Invalid user ID format" });
    }

    const { name, phone } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ error: "Name and phone are required" });
    }

    // Make sure user exists
    const user = await users.findOne({ _id: userId });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Ensure contacts array exists
    if (!Array.isArray(user.contacts)) {
      user.contacts = [];
    }

    // Add new contact
    await users.updateOne(
      { _id: userId },
      { $push: { contacts: { name, phone } } }
    );

    res.json({ message: "Contact added successfully" });
  } catch (err) {
    console.error("Add contact error:", err);
    res.status(500).json({ error: "Failed to add contact" });
  }
};

// Remove a contact by phone
const removeContact = async (req, res) => {
  try {
    const users = getUsersCollection();

    // Validate user ID
    let userId = req.user.id;
    if (!userId) return res.status(400).json({ error: "Missing user ID in token" });
    if (ObjectId.isValid(userId)) {
      userId = new ObjectId(userId);
    } else {
      return res.status(400).json({ error: "Invalid user ID format" });
    }

    const { phone, name } = req.body;
    if (!phone && !name) {
      return res.status(400).json({ error: "Provide either phone or name to remove contact" });
    }

    // Build query for pull
    const pullQuery = {};
    if (phone) pullQuery.phone = phone;
    if (name) pullQuery.name = name;

    const result = await users.updateOne(
      { _id: userId },
      { $pull: { contacts: pullQuery } }
    );

    if (result.modifiedCount === 0) {
      return res.status(404).json({ error: "Contact not found" });
    }

    res.json({ message: "Contact removed successfully" });
  } catch (err) {
    console.error("Remove contact error:", err);
    res.status(500).json({ error: "Failed to remove contact" });
  }
};

const getContacts = async (req, res) => {
  try {
    const users = getUsersCollection();

    // Validate user ID
    let userId = req.user.id;
    if (!userId) return res.status(400).json({ error: "Missing user ID in token" });
    if (ObjectId.isValid(userId)) {
      userId = new ObjectId(userId);
    } else {
      return res.status(400).json({ error: "Invalid user ID format" });
    }

    // Find user and return contacts
    const user = await users.findOne(
      { _id: userId },
      { projection: { contacts: 1, _id: 0 } }
    );

    if (!user) return res.status(404).json({ error: "User not found" });

    res.json({ contacts: user.contacts || [] });
  } catch (err) {
    console.error("Get contacts error:", err);
    res.status(500).json({ error: "Failed to fetch contacts" });
  }
};

module.exports = { getProfile, addContact, removeContact, getContacts };
