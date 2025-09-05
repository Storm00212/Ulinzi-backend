const { Router } = require("express");
const { authMiddleware } = require("../utils/middleware/authMiddleware");
const { getProfile, addContact, removeContact, getContacts } = require("../controllers/userController");

const router = Router();

router.get("/me", authMiddleware, getProfile);
router.post("/contacts", authMiddleware, addContact);
router.delete("/removeContact",authMiddleware, removeContact);
router.get("/getContacts",authMiddleware, getContacts);

module.exports = router;
