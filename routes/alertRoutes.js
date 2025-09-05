const { Router } = require("express");
const { z } = require("zod");
const { authMiddleware } = require("../utils/middleware/authMiddleware.js");
const { validate } = require("../utils/middleware/validate.js");
const { createAlert, markSmsSent } = require("../controllers/alertsController");

const router = Router();

router.post("/", authMiddleware, validate(z.object({
  location: z.object({ lat: z.number(), lng: z.number() }),
  message: z.string().optional(),
  triggeredBy: z.enum(["SOS", "Guardian"]),
})), createAlert);

router.patch("/:id/sms-sent", authMiddleware, markSmsSent);

module.exports = router;
