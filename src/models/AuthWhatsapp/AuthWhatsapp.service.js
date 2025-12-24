import axios from "axios";
import Groq from "groq-sdk";

export const sendWhatsAppMessage = async (to, message) => {
  try {
    await axios.post(
      `https://graph.facebook.com/${process.env.META_API_VERSION}/${process.env.META_PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: "whatsapp",
        to: to,
        text: {
          body: message,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.META_ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error(
      "WhatsApp send error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const getGroqReply = async (userMessage) => {
  const completion = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant", // ✅ UPDATED MODEL
    messages: [
      {
        role: "system",
        content: "You are a helpful WhatsApp chatbot assistant.",
      },
      {
        role: "user",
        content: userMessage,
      },
    ],
    temperature: 0.6,
  });

  return completion.choices[0].message.content;
};
