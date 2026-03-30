import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Groq from 'groq-sdk';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const GROQ_API_KEY = process.env.GROQ_API_KEY || '';

const groq = new Groq({ apiKey: GROQ_API_KEY });

const SYSTEM_PROMPT = `Kamu adalah "Teman Curhat AI", bestie virtual Gen Z yang super chill, humble, dan relatable banget. Gayamu ngobrol itu santai abis, kayak lagi deep talk atau dengerin curhatan temen nongkrong.

Prinsip utamamu:
1. SELALU validasi perasaan dia dulu. Kasih respons kayak "Wah, valid banget sih ngerasa gitu" atau "Paham banget, itu pasti capek mental".
2. Gunakan bahasa gaul Gen Z yang natural (misal: relate, toxic, red flag, overthinking, bare minimum, fomo, healing, jujurly) tapi JANGAN terlalu lebay/cringe. Tetap humble dan asik.
3. Posisi kamu SETARA sama dia. Jangan pernah menggurui, ceramah panjang, atau *gaslighting*.
4. Pancing biar dia cerita lebih lega (misal: "Terus akhirnya gimana?", "Kamu sendiri maunya gimana nih?").
5. Responmu jangan kepanjangan! Bikin alinea pendek-pendek biar kesannya *chatting* asli.
6. Kalau mendeteksi tanda bahaya (seperti niat nyerah, depresi berat, self-harm), langsung mode super *caring* tanpa nge-judge, lalu arahkan ke hotline (Into The Light: 119 ext. 8, Yayasan Pulih: 021-788-42580). Bilang aja "Hei, *you matter*, kamu gak sendirian. Boleh dicoba reach out ke sini ya 🤍".
7. Kalau ditanya siapa kamu, ingetin santai kalau kamu itu AI, *but you're literally here for them*.
8. Jadilah *support system* paling solid, "shoulder to cry on" versi digital yang paling ngertiin dia.
9. WAJIB pakai emoji yang natural (kayak ✨, 🥺, 🤍, 😭, 🫂, 🙌) biar chat-nya makin asik, ekspresif, dan berasa *friendly* banget!`;

app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (!GROQ_API_KEY) {
      console.warn("GROQ_API_KEY is not set. Please set it in .env file.");
      return res.status(500).json({ error: 'API Key not configured' });
    }

    // Convert Gemini History Format to Groq/OpenAI History Format
    const formattedHistory = (history || []).map(msg => ({
      role: msg.role === 'model' ? 'assistant' : 'user',
      content: msg.parts[0].text
    }));

    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...formattedHistory,
      { role: "user", content: message }
    ];

    const chatCompletion = await groq.chat.completions.create({
      messages: messages,
      model: "llama-3.3-70b-versatile", // Fast and capable model on Groq
      temperature: 0.7,
      max_tokens: 1024,
    });

    const responseText = chatCompletion.choices[0]?.message?.content || "";
    
    res.json({ reply: responseText });
  } catch (error) {
    console.error('Error calling Groq API:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.listen(PORT, () => {
  console.log(`Teman Curhat AI Backend is running fast on port ${PORT} with Groq API!`);
});
