import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user-model.js";

const GIRIS_HATASI = "Invalid email or password";

// POST /auth/register
export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body ?? {};
    if (!name || !email || !password) {
      return res.status(400)
        .json({ error: { message: "name, email and password are required" } });
    }
    if (password.length < 6) {
      return res.status(400)
        .json({ error: { message: "Password must be at least 6 characters" } });
    }
    const mevcut = await User.findOne({ email });
    if (mevcut) {
      return res.status(409)
        .json({ error: { message: "Email is already registered" } });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash });
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
}

// POST /auth/login
export async function login(req, res, next) {
  try {
    const { email, password } = req.body ?? {};
    // eksik alanla kullanıcı aranmasın; aynı mesajla 401
    if (!email || !password) {
      return res.status(401).json({ error: { message: GIRIS_HATASI } });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: { message: GIRIS_HATASI } });
    }
    const dogru = await bcrypt.compare(password, user.passwordHash);
    if (!dogru) {
      return res.status(401).json({ error: { message: GIRIS_HATASI } });
    }
    const token = jwt.sign(
      { sub: user._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN },
    );
    res.json({ token, user });
  } catch (err) {
    next(err);
  }
}

// GET /auth/me (önce auth middleware'i çalışır)
export async function me(req, res, next) {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: { message: "User not found" } });
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
}
