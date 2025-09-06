const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

// توکن ربات
const TOKEN = "8344500488:AAFamQJNoCuoxKjAw6VmHIA0aYfXORNhsrA";
const TELEGRAM_API = `https://api.telegram.org/bot${TOKEN}`;

app.post("/webhook", async (req, res) => {
  try {
    console.log("Incoming update:", req.body);

    const chatId = req.body.message?.chat?.id;
    const text = req.body.message?.text;

    if (chatId && text) {
      await axios.post(`${TELEGRAM_API}/sendMessage`, {
        chat_id: chatId,
        text: `تو گفتی: ${text}`
      });
    }

    res.status(200).send("OK"); // 👈 حتماً OK برگردون
  } catch (err) {
    console.error("Error:", err.message);
    res.sendStatus(500);
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Bot server is running on port ${PORT}`);
});
