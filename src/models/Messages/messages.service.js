import db from "../../database/index.js";
import { tableNames } from "../../database/tableName.js";

export const createUserMessageService = async (
  wa_id,
  phone,
  sender,
  message
) => {
  const Query = `INSERT INTO ${tableNames?.MESSAGES} (wa_id , phone , sender , message ) VALUES (?,?,?,?) `;

  try {
    const values = [wa_id, phone, sender, message];

    const [result] = await db.sequelize.query(Query, { replacements: values });
    return result[0];
  } catch (err) {
    throw err;
  }
};

export const getChatListService = async () => {
  const Query = `
    SELECT phone, MAX(created_at) as last_message_time
    FROM messages
    GROUP BY phone
    ORDER BY last_message_time DESC
  `;
  const [result] = await db.sequelize.query(Query);
  return result;
};

export const getChatByPhoneService = async (phone) => {
  const Query = `
    SELECT sender, message, created_at
    FROM messages
    WHERE phone = ?
    ORDER BY created_at ASC
  `;
  const [result] = await db.sequelize.query(Query, {
    replacements: [phone],
  });
  return result;
};
