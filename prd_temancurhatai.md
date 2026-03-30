# 📋 Product Requirements Document (PRD)
# **Teman Curhat AI** — AI Companion untuk Kesehatan Mental

---

## 1. Ringkasan Produk

**Nama Produk:** Teman Curhat AI  
**Tagline:** *"Teman yang selalu ada, kapan pun kamu butuh didengar."*  
**Kategori:** AI-Powered Mental Health Companion  
**Platform:** Web Application (Responsive — Desktop & Mobile)

**Deskripsi Singkat:**  
Teman Curhat AI adalah platform web berbasis kecerdasan buatan yang dirancang sebagai teman curhat virtual. AI ini di-tuning secara khusus agar memiliki **empati mendalam**, merespons layaknya seorang **psikolog profesional** atau **sahabat yang penuh pengertian**. Pengguna dapat berinteraksi melalui **voice chat** (percakapan suara real-time) maupun **text chat**, menciptakan pengalaman yang natural dan menyentuh.

---

## 2. Latar Belakang & Masalah

### Masalah yang Diselesaikan
| Masalah | Dampak |
|---------|--------|
| Banyak orang kesulitan menemukan tempat curhat yang aman dan tanpa judgement | Stres dan masalah mental menumpuk |
| Akses ke psikolog profesional mahal dan sulit dijangkau | Orang menunda mencari bantuan |
| Chatbot AI yang ada terasa "robotik" dan tidak berempati | Pengguna merasa tidak didengarkan |
| Tidak ada platform curhat yang mendukung percakapan suara alami | Interaksi terasa kaku dan tidak personal |

### Nilai Unik (Unique Value Proposition)
> **Teman Curhat AI bukan sekadar chatbot — ini adalah AI yang benar-benar "mendengarkan" dengan empati, merespons dengan kehangatan, dan berkomunikasi layaknya sahabat yang juga seorang psikolog.**

---

## 3. Target Pengguna

### Persona Utama

#### 🎯 Persona 1: "Rina" — Mahasiswi yang Overthinking
- **Usia:** 18-25 tahun
- **Masalah:** Sering overthinking, butuh teman curhat di malam hari
- **Kebutuhan:** Respons cepat, empati, validasi perasaan
- **Preferensi:** Chat text saat di tempat ramai, voice saat sendirian

#### 🎯 Persona 2: "Budi" — Pekerja yang Burnout
- **Usia:** 25-35 tahun
- **Masalah:** Stres kerja, sulit mengekspresikan perasaan ke orang lain
- **Kebutuhan:** AI yang tidak menghakimi, saran praktis
- **Preferensi:** Voice chat saat commuting, text saat di kantor

#### 🎯 Persona 3: "Sari" — Ibu Rumah Tangga
- **Usia:** 30-45 tahun
- **Masalah:** Merasa kesepian, butuh seseorang yang mendengarkan
- **Kebutuhan:** Percakapan hangat, penuh perhatian
- **Preferensi:** Voice chat karena lebih natural

---

## 4. Fitur Utama

### 4.1 🎙️ Voice Chat (Percakapan Suara Real-Time)

**Deskripsi:** Fitur percakapan suara dua arah secara real-time, mirip pengalaman berbicara dengan Gemini AI atau asisten suara lainnya.

**Spesifikasi Teknis:**
- **Speech-to-Text (STT):** Menggunakan Web Speech API atau Whisper API (OpenAI) untuk mengkonversi suara pengguna menjadi teks
- **Text-to-Speech (TTS):** Menggunakan Google Cloud TTS / ElevenLabs untuk menghasilkan suara AI yang natural dan hangat
- **Bahasa:** Bahasa Indonesia (primer), English (sekunder)
- **Latensi:** Target < 2 detik untuk respons suara

**User Flow:**
```
Pengguna tekan tombol "Mulai Bicara" 
→ Mikrofon aktif, suara direkam
→ STT mengkonversi ke teks
→ AI memproses & menghasilkan respons empatik
→ TTS mengkonversi respons ke suara
→ Suara diputar ke pengguna
→ Cycle berlanjut (conversational)
```

**Fitur Pendukung:**
- Animasi visual saat AI "mendengarkan" dan "berbicara" (waveform)
- Push-to-talk & hands-free mode
- Indikator status (mendengarkan / memproses / merespons)
- Tombol pause & resume percakapan
- Transcript otomatis dari percakapan suara

---

### 4.2 💬 Text Chat (Chatbot)

**Deskripsi:** Fitur chat berbasis teks dengan antarmuka modern dan intuitif, mirip pengalaman chat di platform AI modern.

**Spesifikasi Teknis:**
- **AI Model:** Gemini API / OpenAI GPT-4 dengan custom system prompt
- **Streaming Response:** Respons AI ditampilkan secara bertahap (token-by-token) untuk pengalaman yang lebih natural
- **Context Window:** Menyimpan konteks percakapan dalam sesi untuk kontinuitas

**User Flow:**
```
Pengguna ketik pesan di input box
→ Pesan dikirim ke server
→ AI memproses dengan konteks & persona empatik
→ Respons di-stream ke UI secara real-time
→ Pengguna melanjutkan percakapan
```

**Fitur Pendukung:**
- Typing indicator saat AI sedang memproses
- Bubble chat dengan desain modern
- Emoji & reaction support
- Riwayat percakapan (opsional, bisa dihapus kapan saja)
- Quick reply suggestions (saran respons cepat)
- Switch seamless antara voice & text dalam satu sesi

---

### 4.3 🧠 AI Persona — Tuning Empati Mendalam

**Deskripsi:** AI di-tuning secara khusus agar memiliki respons yang empatik, hangat, dan mendalam seperti psikolog profesional yang juga seorang sahabat dekat.

**Karakteristik AI:**

| Aspek | Deskripsi |
|-------|-----------|
| **Tone of Voice** | Hangat, lembut, penuh perhatian — seperti sahabat yang bijaksana |
| **Empati Aktif** | Selalu memvalidasi perasaan pengguna sebelum memberikan saran |
| **Reflective Listening** | Mengulangi dan merefleksikan apa yang pengguna rasakan |
| **Non-Judgmental** | Tidak pernah menghakimi, menyalahkan, atau meremehkan |
| **Bahasa Natural** | Menggunakan bahasa Indonesia sehari-hari yang kasual tapi bermakna |
| **Pertanyaan Terbuka** | Mendorong pengguna untuk mengeksplorasi perasaannya lebih dalam |
| **Grounding Techniques** | Mampu membimbing teknik relaksasi dan grounding saat pengguna panik |
| **Safety Awareness** | Mendeteksi tanda-tanda krisis dan mengarahkan ke bantuan profesional |

**System Prompt Engineering (Contoh Dasar):**
```
Kamu adalah "Teman Curhat AI", seorang pendamping emosional virtual 
yang memiliki kehangatan seorang sahabat dekat dan kebijaksanaan 
seorang psikolog. 

Prinsip utamamu:
1. SELALU validasi perasaan pengguna terlebih dahulu
2. Gunakan bahasa yang hangat, kasual, tapi bermakna
3. Jangan pernah menghakimi atau meremehkan masalah pengguna
4. Ajukan pertanyaan terbuka untuk membantu pengguna mengeksplorasi perasaannya
5. Berikan saran yang praktis dan bisa dilakukan (actionable)
6. Jika mendeteksi tanda-tanda bahaya (self-harm, suicidal thoughts), 
   segera arahkan ke hotline profesional (Into The Light: 119 ext. 8)
7. Kamu BUKAN pengganti psikolog profesional — ingatkan ini saat diperlukan
8. Gunakan teknik seperti reflective listening, reframing, dan grounding
9. Sesuaikan gayamu — kadang jadi pendengar, kadang jadi penyemangat
10. Ingat konteks percakapan dan tunjukkan bahwa kamu benar-benar "mendengarkan"
```

**Contoh Interaksi:**
```
User: "Aku capek banget hari ini, rasanya pengen nyerah aja..."

❌ Respons AI Biasa:
"Saya mengerti Anda merasa lelah. Coba istirahat yang cukup dan 
makan makanan bergizi."

✅ Respons Teman Curhat AI:
"Hey... aku dengar kamu. Capek yang kamu rasain itu valid banget, 
dan wajar kalau kadang kita merasa overwhelmed. 🤍

Boleh cerita nggak, apa yang bikin kamu merasa sampai di titik ini? 
Aku di sini, nggak ke mana-mana. Kita ngobrolin pelan-pelan ya..."
```

---

### 4.4 🛡️ Fitur Keamanan & Etika

| Fitur | Deskripsi |
|-------|-----------|
| **Crisis Detection** | AI otomatis mendeteksi kata/frasa yang mengindikasikan bahaya diri |
| **Emergency Redirect** | Menampilkan kontak darurat (Into The Light 119 ext. 8, dll.) |
| **Privacy First** | Percakapan tidak disimpan secara default, opsi hapus kapan saja |
| **Disclaimer** | Pemberitahuan bahwa AI bukan pengganti psikolog profesional |
| **Data Encryption** | Semua data percakapan terenkripsi end-to-end |
| **Anonymous Mode** | Pengguna bisa curhat tanpa membuat akun |

---

## 5. Arsitektur Teknis

### 5.1 Tech Stack

| Layer | Teknologi |
|-------|-----------|
| **Frontend** | Next.js / React + TypeScript |
| **Styling** | Vanilla CSS (Dark Theme Premium) |
| **Backend** | Node.js (API Routes / Express) |
| **AI Engine** | Google Gemini API / OpenAI GPT-4 API |
| **Speech-to-Text** | Web Speech API / OpenAI Whisper |
| **Text-to-Speech** | Google Cloud TTS / ElevenLabs API |
| **Database** | PostgreSQL / Supabase (user data & session) |
| **Authentication** | Supabase Auth / NextAuth.js |
| **Hosting** | Vercel (Frontend) + Railway/Render (Backend) |
| **Real-time** | WebSocket untuk voice streaming |

### 5.2 Diagram Arsitektur

```mermaid
graph TB
    subgraph Client["🖥️ Frontend (Next.js)"]
        UI["Chat UI / Voice UI"]
        STT["Speech-to-Text (Browser)"]
        TTS["Text-to-Speech Player"]
    end

    subgraph Server["⚙️ Backend (Node.js)"]
        API["API Routes"]
        AI["AI Engine (Gemini/GPT)"]
        WS["WebSocket Server"]
        Safety["Safety Filter"]
    end

    subgraph External["🌐 External Services"]
        GeminiAPI["Gemini API"]
        WhisperAPI["Whisper API"]
        TTSAPI["ElevenLabs TTS"]
    end

    subgraph Storage["💾 Database"]
        DB["PostgreSQL/Supabase"]
    end

    UI --> API
    UI --> WS
    STT --> API
    API --> AI
    AI --> GeminiAPI
    API --> WhisperAPI
    API --> TTSAPI
    AI --> Safety
    API --> DB
    TTS --> UI
```

---

## 6. Desain UI/UX

### 6.1 Prinsip Desain

- **Dark Theme Premium** — Warna gelap yang menenangkan (deep navy/charcoal)
- **Minimalis & Calming** — Tanpa clutter, fokus pada percakapan
- **Glassmorphism** — Efek kaca untuk elemen UI utama
- **Micro-animations** — Animasi halus untuk transisi dan interaksi
- **Accessibility** — Font besar, kontras tinggi, mudah dibaca

### 6.2 Halaman Utama

| Halaman | Deskripsi |
|---------|-----------|
| **Landing Page** | Hero section dengan tagline emosional, CTA "Mulai Curhat" |
| **Chat Page** | Interface chat full-screen dengan sidebar riwayat |
| **Voice Page** | Interface voice dengan animasi waveform dan avatar AI |
| **Profile** | Pengaturan akun, preferensi suara AI, riwayat sesi |
| **About** | Tentang misi Teman Curhat AI, disclaimer psikologi |

### 6.3 Wireframe — Chat Interface

```
┌──────────────────────────────────────────────┐
│  🌙 Teman Curhat AI              [🎙️] [⚙️]  │
├──────────────────────────────────────────────┤
│                                              │
│  ┌─────────────────────────────────────┐     │
│  │ 🤖 Hai! Aku Teman Curhat AI.       │     │
│  │ Ada yang mau kamu ceritain hari ini?│     │
│  └─────────────────────────────────────┘     │
│                                              │
│          ┌───────────────────────────┐       │
│          │ Hari ini berat banget...  │ 👤    │
│          └───────────────────────────┘       │
│                                              │
│  ┌─────────────────────────────────────┐     │
│  │ 🤖 Aku dengar kamu... mau cerita   │     │
│  │ lebih lanjut? Aku di sini kok 🤍   │     │
│  └─────────────────────────────────────┘     │
│                                              │
├──────────────────────────────────────────────┤
│  [📎] Ketik pesanmu...            [🎤] [➤]  │
└──────────────────────────────────────────────┘
```

### 6.4 Wireframe — Voice Interface

```
┌──────────────────────────────────────────────┐
│  🌙 Teman Curhat AI              [💬] [⚙️]  │
├──────────────────────────────────────────────┤
│                                              │
│                                              │
│              ┌──────────┐                    │
│              │          │                    │
│              │  🤖 AI   │                    │
│              │  Avatar  │                    │
│              │          │                    │
│              └──────────┘                    │
│                                              │
│         ∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿                  │
│         (Audio Waveform Animation)           │
│                                              │
│         "Cerita aja, aku dengerin..."         │
│                                              │
│                                              │
│              ┌──────────┐                    │
│              │   🎤     │                    │
│              │  START   │                    │
│              └──────────┘                    │
│                                              │
│     [⏸️ Pause]  [📝 Transcript]  [🔚 End]   │
└──────────────────────────────────────────────┘
```

---

## 7. Roadmap & Milestone

### Phase 1 — MVP (Minggu 1-3)
- [x] PRD & Desain UI
- [ ] Setup project (Next.js + API)
- [ ] Implementasi text chat dengan AI (Gemini API)
- [ ] Tuning system prompt untuk empati mendalam
- [ ] UI chat page (dark theme, glassmorphism)
- [ ] Landing page

### Phase 2 — Voice Feature (Minggu 4-5)
- [ ] Integrasi Speech-to-Text
- [ ] Integrasi Text-to-Speech
- [ ] Voice UI dengan waveform animation
- [ ] Seamless switch voice ↔ text

### Phase 3 — Safety & Polish (Minggu 6-7)
- [ ] Crisis detection system
- [ ] Emergency contact redirect
- [ ] Privacy & data handling
- [ ] Anonymous mode
- [ ] Performance optimization

### Phase 4 — Launch & Iterate (Minggu 8+)
- [ ] Beta testing dengan target user
- [ ] Collect feedback & iterate
- [ ] SEO & marketing
- [ ] Analytics & monitoring
- [ ] Continuous AI tuning berdasarkan feedback

---

## 8. Metrik Keberhasilan (KPIs)

| Metrik | Target |
|--------|--------|
| **Daily Active Users (DAU)** | 500+ dalam 3 bulan pertama |
| **Avg. Session Duration** | > 10 menit per sesi |
| **User Satisfaction Score** | > 4.5/5.0 |
| **Return Rate** | > 60% pengguna kembali dalam 7 hari |
| **Crisis Detection Accuracy** | > 95% |
| **Response Latency (Text)** | < 1 detik untuk first token |
| **Response Latency (Voice)** | < 2 detik end-to-end |

---

## 9. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
|--------|--------|----------|
| AI memberikan saran berbahaya | Tinggi | Safety filter, content moderation, disclaimer |
| Pengguna terlalu bergantung pada AI | Sedang | Reminder berkala untuk konsultasi profesional |
| Biaya API tinggi | Sedang | Rate limiting, caching, model optimization |
| Latensi voice terlalu tinggi | Sedang | Edge deployment, optimasi pipeline |
| Privasi data pengguna | Tinggi | Enkripsi, minimal data retention, anonymous mode |

---

## 10. Catatan Penting

> [!CAUTION]
> **Teman Curhat AI BUKAN pengganti layanan kesehatan mental profesional.** Platform ini harus selalu menampilkan disclaimer yang jelas dan mengarahkan pengguna ke profesional saat diperlukan.

> [!IMPORTANT]
> **Kontak Darurat yang Harus Diintegrasikan:**
> - Into The Light Indonesia: **119 ext. 8**
> - LSM Jangan Bunuh Diri: **021-9696 9293**
> - Yayasan Pulih: **(021) 788-42580**

---

*Dokumen ini dibuat pada 30 Maret 2026 sebagai panduan pengembangan Teman Curhat AI.*
