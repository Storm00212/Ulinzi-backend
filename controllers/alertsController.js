const { ObjectId } = require("mongodb");
const { getAlertsCollection } = require("../models/alertModel");
const { getUsersCollection } = require("../models/userModel");
const { sendWhatsAppInfobip } = require("../utils/infobip"); // WhatsApp util

// Create an alert + notify trusted contacts via Infobip WhatsApp
const createAlert = async (req, res) => {
  try {
    const alerts = getAlertsCollection();
    const users = getUsersCollection();

    // Validate user ID
    let userId = req.user.id;
    if (!ObjectId.isValid(userId)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }
    userId = new ObjectId(userId);

    // Create new alert document
    const { location, message, triggeredBy } = req.body;
    const alert = {
      userId,
      location,
      message: message || "🚨 SOS Alert!",
      triggeredBy,
      createdAt: new Date(),
      smsSent: false,
    };
    const result = await alerts.insertOne(alert);

    // Fetch trusted contacts from user
    const user = await users.findOne(
      { _id: userId },
      { projection: { contacts: 1, email: 1, name: 1 } }
    );

    if (user && Array.isArray(user.contacts) && user.contacts.length > 0) {
      for (const contact of user.contacts) {
        try {
          await sendWhatsAppInfobip(
            contact.phone,
            `🚨 SOS Alert from ${user.name || user.email}\n\n` +
            `📍 Location: https://maps.google.com/?q=${location.lat},${location.lng}\n` +
            `📝 Message: ${alert.message}`
          );
          console.log(`WhatsApp sent to ${contact.phone}`);
        } catch (smsErr) {
          console.error(`Failed to send WhatsApp to ${contact.phone}:`, smsErr.message);
        }
      }
    }

    res.status(201).json({
      message: "Alert created and WhatsApp messages sent to trusted contacts",
      alertId: result.insertedId,
    });
  } catch (err) {
    console.error("Create alert error:", err);
    res.status(500).json({ error: "Failed to create alert" });
  }
};

// Mark SMS as sent
const markSmsSent = async (req, res) => {
  try {
    const alerts = getAlertsCollection();
    const { id } = req.params;

    if (!ObjectId.isValid(id)) return res.status(400).json({ error: "Invalid alert ID" });

    await alerts.updateOne({ _id: new ObjectId(id) }, { $set: { smsSent: true } });

    res.json({ message: "SMS marked as sent" });
  } catch (err) {
    console.error("markSmsSent error:", err);
    res.status(500).json({ error: "Failed to update SMS status" });
  }
};

module.exports = { createAlert, markSmsSent };
