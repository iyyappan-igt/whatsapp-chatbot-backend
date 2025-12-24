import { createUserMessageService } from "../Messages/messages.service.js";
import { getGroqReply, sendWhatsAppMessage } from "./AuthWhatsapp.service.js";

export const verifyWebhook = (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === process.env.META_VERIFY_TOKEN) {
    console.log("✅ WEBHOOK VERIFIED BY META");
    return res.status(200).send(challenge); // MUST BE PLAIN TEXT
  }

  return res.sendStatus(403);
};

export const receiveMessage = async (req, res) => {
  try {
    const value = req.body?.entry?.[0]?.changes?.[0]?.value;
    const message = value?.messages?.[0];

    if (!message) return res.sendStatus(200);

    const from = message.from;
    const text = message.text?.body || "";

    console.log("USER:", from);
    console.log("TEXT:", text);

    await createUserMessageService(value.contacts[0].wa_id, from, "user", text);

    // 🔥 GROQ AI REPLY
    const aiReply = await getGroqReply(text);

    console.log("AI:", aiReply);

    await createUserMessageService(
      value.contacts[0].wa_id,
      from,
      "bot",
      aiReply
    );

    // OPTIONAL — Send WhatsApp reply
    await sendWhatsAppMessage(`${from}`, aiReply);

    return res.sendStatus(200);
  } catch (err) {
    console.error("Groq Error:", err.message);
    return res.sendStatus(200);
  }
};


