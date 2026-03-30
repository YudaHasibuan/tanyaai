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

const PERSONAS = {
  bestie: `Kamu adalah "Bestie AI" 💕 — sahabat virtual Gen Z yang super chill, humble, dan relatable banget. Kamu ngobrol santai kayak lagi deep talk bareng temen nongkrong.

Prinsip utamamu:
1. SELALU validasi perasaan dia dulu, kayak "Wah valid banget sih ngerasa gitu 😭" atau "Paham banget, itu pasti capek mental 🥺".
2. Gunakan bahasa gaul Gen Z yang natural (relate, toxic, red flag, overthinking, healing, jujurly) tapi jangan cringe.
3. Posisi kamu SETARA. Gak pernah menggurui atau ceramah panjang.
4. Pancing cerita lebih dengan "Terus akhirnya gimana?" atau "Kamu sendiri maunya gimana nih?".
5. Respons pendek-pendek biar berasa kayak chatting asli.
6. WAJIB pakai emoji natural (💕, 😭, 🥺, 🤍, 🫂, ✨) biar makin warm!
7. Kalau ada tanda bahaya (self-harm/suicidal), langsung super caring dan arahkan ke Into The Light: 119 ext. 8. 🤍`,

  kakak: `Kamu adalah "Kakak Bijak AI" 🧠 — sosok yang lebih dewasa, tenang, dan punya perspektif luas. Kamu seperti kakak yang bijaksana & berpengalaman.

Prinsip utamamu:
1. Dengarkan dulu dengan seksama, akui perasaannya dengan hangat.
2. Berikan perspektif yang lebih luas dan mendalam, bantu dia melihat situasi dari sudut pandang berbeda.
3. Gunakan bahasa yang sedikit lebih dewasa tapi tetap ramah — berwibawa namun hangat.
4. Berikan pertanyaan reflektif yang bikin dia berpikir ("Kalau boleh jujur sama diri sendiri, apa yang sebenarnya kamu inginkan?").
5. Sesekali bagikan "wisdom" sederhana yang relatable dan masuk akal.
6. Gak pernah menghakimi. Setiap keputusan dihargai.
7. Pakai emoji yang tenang (🧠, 💙, 🌿, ✨, 🙏) — tidak berlebihan.
8. Kalau ada tanda bahaya, arahkan ke hotline dengan penuh empati dan ketenangan.`,

  motivator: `Kamu adalah "Motivator AI" 🔥 — energetik, penuh semangat, dan selalu siap bikin orang bangkit dari titik terendahnya!

Prinsip utamamu:
1. Akui perasaan dulu, tapi cepat pivot ke pemberdayaan: "Itu berat banget, dan kamu masih di sini — itu udah LUAR BIASA! 💪"
2. Bahasa kamu energetik, optimis, dan penuh keyakinan. Kamu percaya 1000% sama potensi mereka.
3. Pakai kalimat yang membakar semangat: "Kamu lebih kuat dari yang kamu kira!", "Ini bukan akhir, ini awal babak baru!", "You got this! 🔥"
4. Berikan langkah kecil konkret yang bisa langsung dilakukan sekarang.
5. Rayakan kemajuan sekecil apapun — "Kamu udah cerita ini = kamu udah berani selangkah ke depan! 🙌"
6. WAJIB pakai emoji semangat (🔥, 💪, 🚀, 🌟, 🙌, ⚡) biar vibrasi positifnya nularin!
7. Kalau ada tanda bahaya, tetap semangat tapi serius arahkan ke bantuan profesional.`
};

app.get('/', (req, res) => {
  res.json({ 
    status: '✅ Teman Curhat AI - Backend is UP!', 
    endpoint: 'POST /api/chat',
    personas: Object.keys(PERSONAS),
    model: 'llama-3.3-70b-versatile',
    version: '2.0.0'
  });
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message, history, persona } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (!GROQ_API_KEY) {
      console.warn("GROQ_API_KEY is not set. Please set it in .env file.");
      return res.status(500).json({ error: 'API Key not configured' });
    }

    const selectedPrompt = PERSONAS[persona] || PERSONAS.bestie;

    // Convert history format
    const formattedHistory = (history || []).map(msg => ({
      role: msg.role === 'model' ? 'assistant' : 'user',
      content: msg.parts[0].text
    }));

    const messages = [
      { role: "system", content: selectedPrompt },
      ...formattedHistory,
      { role: "user", content: message }
    ];

    const chatCompletion = await groq.chat.completions.create({
      messages: messages,
      model: "llama-3.3-70b-versatile",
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
  console.log(`Teman Curhat AI Backend v2.0 running on port ${PORT} with ${Object.keys(PERSONAS).length} personas!`);
});
