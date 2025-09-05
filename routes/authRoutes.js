const { Router } = require("express");
const { z } = require("zod");
const { validate } = require("../utils/middleware/validate");
const { register, login } = require("../controllers/authController");

const router = Router();

router.post("/register", validate(z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
})), register);

router.post("/login", validate(z.object({
  email: z.string().email(),
  password: z.string(),
})), login);

module.exports = router;
