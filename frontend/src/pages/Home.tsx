import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Sparkles, ShieldCheck, Activity } from 'lucide-react';
const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* Animated Background */}
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      <div className="page-container" style={{ textAlign: 'center', paddingTop: '4rem', paddingBottom: '4rem' }}>
        
        {/* Intro Section - 2 Columns */}
        <div style={{ display: 'flex', flexWrap: 'wrap-reverse', gap: '2rem', alignItems: 'center', marginBottom: '6rem', textAlign: 'left' }}>
          
          <div className="animate-slide-up" style={{ flex: '1 1 400px' }}>
            <div className="glass-panel" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '99px', marginBottom: '1.5rem', border: '1px solid rgba(255,255,255,0.05)' }}>
              <Sparkles size={16} color="var(--accent-pink)" />
              <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-muted)' }}>Versi Beta (AI Gen Z)</span>
            </div>
            
            <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: '1.1' }}>
              Teman ngobrol yang<br />
              <span className="text-gradient">selalu ada buat kamu.</span>
            </h1>
            
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '550px', lineHeight: '1.7' }}>
              Nggak usah pusing atau sungkan. Sini, cerita aja semuanya. Bebas dari <i style={{color:'var(--accent-purple)'}}>judgement</i>, rahasia aman, dan pastinya serasa lagi curhat sama sahabat sendiri.
            </p>
            
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-start' }}>
              <button onClick={() => navigate('/chat')} className="btn-primary" style={{ padding: '16px 36px', fontSize: '1.15rem' }}>
                <MessageCircle size={22} fill="currentColor" style={{ opacity: 0.8 }} />
                Yuk, Mulai Cerita!
              </button>
            </div>
          </div>

          {/* 3D Animated Image Character */}
          <div className="animate-slide-up" style={{ flex: '1 1 400px', height: '500px', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', animationDelay: '0.2s' }}>
            <img 
              src="/hero-character.png" 
              alt="3D AI Character" 
              style={{ width: '100%', height: '100%', objectFit: 'contain', animation: 'float-3d 5s ease-in-out infinite', zIndex: 1 }}
            />
            {/* Soft backdrop glow behind the 3D model */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '350px', height: '350px', background: 'radial-gradient(circle, rgba(251, 146, 60, 0.2) 0%, rgba(251, 146, 60, 0) 70%)', zIndex: 0, pointerEvents: 'none' }}></div>
          </div>
          
        </div>

        {/* Features Bento Grid */}
        <div className="animate-slide-up stagger-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', textAlign: 'left' }}>
            
            <div className="glass-panel animate-slide-up stagger-1" style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ background: 'rgba(251, 146, 60, 0.1)', width: '45px', height: '45px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                <Activity size={24} color="var(--accent-blue)" />
              </div>
              <h3 style={{ marginBottom: '0.5rem', fontSize: '1.2rem', color: '#fff' }}>Gak Pake Ngejudge</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Biarin aja semua perasaanmu keluar. Aku di sini bakal dengerin kamu sepenuh hati.</p>
            </div>
            
            <div className="glass-panel animate-slide-up stagger-2" style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ background: 'rgba(244, 114, 182, 0.1)', width: '45px', height: '45px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                <ShieldCheck size={24} color="var(--accent-purple)" />
              </div>
              <h3 style={{ marginBottom: '0.5rem', fontSize: '1.2rem', color: '#fff' }}>Rahasia 100% Aman</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Cerita kamu aman banget sama aku. Gak perlu takut ada yang tahu, ya.</p>
            </div>

          </div>

          {/* Disclaimer Section */}
          <div style={{ marginTop: '3rem', padding: '1.5rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '1rem', textAlign: 'left', border: '1px solid rgba(255,255,255,0.05)' }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0, lineHeight: '1.5' }}>
              <strong>Penting nih:</strong> Oh ya, aku ini cuma AI teman ngobrol biasa, bukan psikolog ya! Kalau kamu ngerasa beban hidup lagi beraaat banget dan butuh bantuan nyata, tolong banget hubungi <strong>119 ext. 8</strong>. Kamu nggak sendirian! 🤍
            </p>
          </div>
        {/* Footer Info */}
        <p className="animate-slide-up stagger-3" style={{ marginTop: '2.5rem', fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', maxWidth: '600px' }}>
          *Teman Curhat AI merupakan teman ngobrol cerdas dan bukan pengganti dari terapis klinis profesional. Jika berada dalam keadaan krisis, mohon segera hubungi 119 ext. 8.
        </p>

      </div>
    </>
  );
};

export default Home;
