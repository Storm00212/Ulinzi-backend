const { Router } = require("express");
const { authMiddleware } = require("../utils/middleware/authMiddleware.js");
const { reportUnsafe, getReports } = require("../controllers/mapController");

const router = Router();

router.post("/", authMiddleware, reportUnsafe);
router.get("/", authMiddleware, getReports);

module.exports = router;
