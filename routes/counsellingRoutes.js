const { Router } = require("express");
const { authMiddleware } = require("../utils/middleware/authMiddleware.js");
const { startSession, appendNote, closeSession } = require("../controllers/counsellingController");

const router = Router();

router.post("/", authMiddleware, startSession);
router.post("/:id/notes", authMiddleware, appendNote);
router.post("/:id/close", authMiddleware, closeSession);

module.exports = router;
