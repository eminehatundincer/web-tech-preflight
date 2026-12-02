import { Router } from "express";
import { login, me, register } from "../controllers/auth-controller.js";
import { auth } from "../middleware/auth.js";

// app.js'te "/auth" önek verildi
const router = Router();
router.post("/register", register);
router.post("/login", login);
router.get("/me", auth, me); // önce middleware, sonra me

export default router;
