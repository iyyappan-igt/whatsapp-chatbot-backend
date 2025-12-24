import { sendWhatsAppMessage } from "../AuthWhatsapp/AuthWhatsapp.service.js";
import {
  createUserMessageService,
  getChatByPhoneService,
  getChatListService,
} from "./messages.service.js";

export const getChatList = async (req, res) => {
  const chatlist = await getChatListService();

  return res.status(200).send({
    message: "success",
    data: chatlist,
  });
};

export const getChatByPhone = async (req, res) => {
  const { phone } = req.params;
  const messages = await getChatByPhoneService(phone);
  res.json(messages);
};

export const sendAdminMessage = async (req, res) => {
  const { phone, message } = req.body;

  await sendWhatsAppMessage(phone, message);

  await createUserMessageService(null, phone, "admin", message);

  res.json({ success: true });
};


