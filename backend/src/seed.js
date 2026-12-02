import "dotenv/config";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDatabase } from "./config/database.js";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";
import { seedEvents } from "./data/seed-events.js";

await connectDatabase();
await Event.deleteMany({});
await User.deleteMany({});

// Seed kullanıcısı: parolası rastgele, veritabanında sadece hash'i durur
const parola = crypto.randomBytes(16).toString("hex");
const seedUser = await User.create({
  name: "Seed Kullanıcısı",
  email: "seed@kampus.local",
  passwordHash: await bcrypt.hash(parola, 10),
});

const created = await Event.insertMany(
  seedEvents.map((e) => ({ ...e, owner: seedUser._id })));
console.log(`${created.length} etkinlik eklendi`);
await mongoose.disconnect();
