import React from 'react';

export type Persona = 'bestie' | 'kakak' | 'motivator';

interface PersonaConfig {
  id: Persona;
  emoji: string;
  name: string;
  tagline: string;
  accentColor: string;
  bgColor: string;
}

const PERSONA_LIST: PersonaConfig[] = [
  {
    id: 'bestie',
    emoji: '💕',
    name: 'Bestie',
    tagline: 'Santai, chill, dan relatable banget',
    accentColor: '#ec4899',
    bgColor: 'rgba(236, 72, 153, 0.1)',
  },
  {
    id: 'kakak',
    emoji: '🧠',
    name: 'Kakak Bijak',
    tagline: 'Tenang, dewasa, penuh perspektif',
    accentColor: '#38bdf8',
    bgColor: 'rgba(56, 189, 248, 0.1)',
  },
  {
    id: 'motivator',
    emoji: '🔥',
    name: 'Motivator',
    tagline: 'Energetik, semangat, bikin bangkit',
    accentColor: '#fb923c',
    bgColor: 'rgba(251, 146, 60, 0.1)',
  },
];

interface PersonaSelectorProps {
  selected: Persona;
  onSelect: (p: Persona) => void;
}

const PersonaSelector: React.FC<PersonaSelectorProps> = ({ selected, onSelect }) => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>
          Mau ngobrol sama siapa hari ini? ✨
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
          Pilih persona AI yang paling cocok sama mood kamu sekarang!
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
        gap: '1.25rem', 
        maxWidth: '800px',
        width: '100%',
        marginBottom: '2.5rem'
      }}>
        {PERSONA_LIST.map((p) => (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            style={{
              background: selected === p.id ? p.bgColor : 'rgba(255,255,255,0.03)',
              border: selected === p.id 
                ? `2px solid ${p.accentColor}` 
                : '2px solid rgba(255,255,255,0.08)',
              borderRadius: '24px',
              padding: '2rem 1.5rem',
              cursor: 'pointer',
              textAlign: 'center',
              transition: 'all 0.25s ease',
              boxShadow: selected === p.id 
                ? `0 0 30px ${p.accentColor}30` 
                : 'none',
              transform: selected === p.id ? 'translateY(-4px)' : 'none',
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>{p.emoji}</div>
            <h3 style={{ 
              fontSize: '1.2rem', 
              color: selected === p.id ? p.accentColor : 'var(--text-main)',
              marginBottom: '0.4rem',
              fontWeight: 700
            }}>
              {p.name}
            </h3>
            <p style={{ 
              fontSize: '0.9rem', 
              color: 'var(--text-muted)', 
              margin: 0,
              lineHeight: '1.5'
            }}>
              {p.tagline}
            </p>
          </button>
        ))}
      </div>

      <button
        onClick={() => onSelect(selected)}
        className="btn-primary"
        style={{ padding: '14px 40px', fontSize: '1.05rem' }}
      >
        Yuk, Mulai Ngobrol! →
      </button>
    </div>
  );
};

export default PersonaSelector;
