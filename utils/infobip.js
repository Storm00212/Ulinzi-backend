const axios = require("axios");

const sendWhatsAppInfobip = async (to, text) => {
  try {
    const response = await axios.post(
      `${process.env.INFOBIP_BASE_URL}/whatsapp/1/message/text`,
      {
        from: process.env.INFOBIP_WHATSAPP_NUMBER, // your Infobip WhatsApp sender number
        to,
        content: { text },
      },
      {
        headers: {
          Authorization: `App ${process.env.INFOBIP_API_KEY}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("Infobip WhatsApp error:", error.response?.data || error.message);
    throw error;
  }
};

module.exports = {sendWhatsAppInfobip};
