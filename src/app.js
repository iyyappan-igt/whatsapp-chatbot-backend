import express from "express";
import cors from "cors";

import db from "./database/index.js";
import AuthWhatsappRouter from "./models/AuthWhatsapp/AuthWhatsapp.routes.js";
import WhatsappMessageRouter from "./models/Messages/messages.routes.js";

const app = express();

/* ===============================
   REQUIRED FOR META WEBHOOK
================================ */
app.use(cors());
app.use(express.json()); // 🚨 MUST BE FIRST
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log("➡️ Incoming:", req.method, req.url);
  next();
});

/* ===============================
   ROUTES
================================ */
app.use("/api/whatsapp", AuthWhatsappRouter, WhatsappMessageRouter);

/* ===============================
   HEALTH CHECK
================================ */
app.get("/", (req, res) => {
  res.json({ status: "OK" });
});

/* ===============================
   DATABASE
================================ */
await db.sequelize.sync();
console.log("DB connected");

/* ===============================
   SERVER
================================ */
app.listen(8000, "0.0.0.0", () => {
  console.log("🚀 Server running on 8000");
});
