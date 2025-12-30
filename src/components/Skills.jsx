import { useState } from 'react';

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const skills = [
    { name: 'Flutter', icon: '📱', category: 'Mobile', color: '#02569B' },
    { 
      name: 'Kotlin', 
      icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="56" height="56">
        <linearGradient id="kotlin-a" x1="-125.602" x2="-124.485" y1="61.11" y2="62.227" gradientTransform="matrix(20 0 0 -20 2508 1244.27)" gradientUnits="userSpaceOnUse">
          <stop offset=".108" stopColor="#c757bc"></stop>
          <stop offset=".173" stopColor="#cd5ca9"></stop>
          <stop offset=".492" stopColor="#e8744f"></stop>
          <stop offset=".716" stopColor="#f88316"></stop>
          <stop offset=".823" stopColor="#ff8900"></stop>
        </linearGradient>
        <path fill="url(#kotlin-a)" d="M12.05 0 0 12.672V24l12.032-12.054L24 0H12.05z"></path>
        <linearGradient id="kotlin-b" x1="-125.017" x2="-124.473" y1="60.797" y2="61.341" gradientTransform="matrix(20 0 0 -20 2508 1244.27)" gradientUnits="userSpaceOnUse">
          <stop offset=".296" stopColor="#00afff"></stop>
          <stop offset=".694" stopColor="#5282ff"></stop>
          <stop offset="1" stopColor="#945dff"></stop>
        </linearGradient>
        <path fill="url(#kotlin-b)" d="m0 24 12.032-12.053L24 24H0z"></path>
        <linearGradient id="kotlin-c" x1="-125.414" x2="-125.033" y1="61.882" y2="62.264" gradientTransform="matrix(20 0 0 -20 2508 1244.27)" gradientUnits="userSpaceOnUse">
          <stop offset=".296" stopColor="#00afff"></stop>
          <stop offset=".694" stopColor="#5282ff"></stop>
          <stop offset="1" stopColor="#945dff"></stop>
        </linearGradient>
        <path fill="url(#kotlin-c)" d="M0 0h12.05L0 12.672V0z"></path>
      </svg>, 
      category: 'Mobile', 
      color: '#7F52FF' 
    },

    { name: 'React', icon: '⚛️', category: 'Web', color: '#61DAFB' },
    { name: 'JavaScript', icon: '💛', category: 'Web', color: '#F7DF1E' },
    { name: 'Node.js', icon: '🟢', category: 'Backend', color: '#339933' },
    { name: 'Firebase', icon: '🔥', category: 'Backend', color: '#FFCA28' },
    { name: 'Python', icon: '🐍', category: 'Languages', color: '#3776AB' },
    { name: 'HTML', icon: '🌐', category: 'Web', color: '#E34F26' },
    { name: 'CSS', icon: '🎨', category: 'Web', color: '#1572B6' },
    { name: 'PHP', icon: '🐘', category: 'Backend', color: '#777BB4' },
    { 
      name: 'REST API', 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" fill="none" stroke="#FF6C37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="14" r="3"/>
        <circle cx="42" cy="14" r="3"/>
        <circle cx="14" cy="42" r="3"/>
        <circle cx="42" cy="42" r="3"/>
        <line x1="14" y1="17" x2="14" y2="39"/>
        <line x1="17" y1="14" x2="39" y2="14"/>
        <line x1="42" y1="17" x2="42" y2="39"/>
        <line x1="17" y1="42" x2="39" y2="42"/>
      </svg>, 
      category: 'Backend', 
      color: '#FF6C37' 
    },
    { name: 'Git', icon: <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <path fill="currentColor" d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.36 6.85 9.72.5.1.68-.22.68-.49 0-.24-.01-.86-.01-1.69-2.79.62-3.38-1.19-3.38-1.19-.45-1.17-1.11-1.48-1.11-1.48-.91-.63.07-.62.07-.62 1 .07 1.52 1.06 1.52 1.06 .9 1.56 2.36 1.11 2.94 .85 .09-.67 .35-1.11 .64-1.37 -2.23-.26 -4.57-1.14 -4.57-5.08 0 -1.12 .39-2.03 1.03-2.74 -.1-.26 -.45-1.3 .1-2.71 0 0 .84-.27 2.75 1.04 .8-.23 1.65-.35 2.5-.35s1.7 .12 2.5 .35c1.91-1.31 2.75-1.04 2.75-1.04 .56 1.41 .21 2.45 .1 2.71 .64 .71 1.03 1.62 1.03 2.74 0 3.95 -2.35 4.81 -4.59 5.07 .36 .32 .68 .95 .68 1.92 0 1.39-.01 2.51-.01 2.85 0 .27 .18 .6 .69 .49 3.98 -1.36 6.84 -5.2 6.84 -9.72C22 6.58 17.52 2 12 2Z"/>
</svg>
, category: 'Tools', color: '#F05032' }
  ];

  const styles = {
    section: {
      padding: '8rem 2rem 5rem',
      maxWidth: '1200px',
      margin: '0 auto',
      animation: 'fadeIn 0.8s ease',
      opacity: 1
    },
    h2: {
      fontSize: '3rem',
      textAlign: 'center',
      marginBottom: '1rem',
      background: 'linear-gradient(135deg, #ffffff, #c084fc)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    subtitle: {
      textAlign: 'center',
      color: '#9ca3af',
      marginBottom: '4rem',
      fontSize: '1.2rem'
    },
    gridCols: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
      gap: '1.5rem',
      marginBottom: '4rem'
    },
    card: {
      background: 'rgba(30, 41, 59, 0.6)',
      border: '2px solid rgba(168, 85, 247, 0.3)',
      borderRadius: '20px',
      padding: '2rem 1.5rem',
      backdropFilter: 'blur(10px)',
      textAlign: 'center',
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden'
    },
    infoGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: '2rem',
      marginTop: '4rem'
    },
    infoCard: {
      background: 'rgba(30, 41, 59, 0.6)',
      border: '2px solid rgba(168, 85, 247, 0.3)',
      borderRadius: '20px',
      padding: '2.5rem',
      backdropFilter: 'blur(10px)',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    }
  };

  return (
    <section style={styles.section}>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      <h2 style={styles.h2}>Mes Compétences</h2>
      <p style={styles.subtitle}>Technologies et outils que je maîtrise</p>
      <div style={styles.gridCols}>
        {skills.map((skill, index) => (
          <div 
            key={skill.name} 
            style={{
              ...styles.card,
              animation: `slideInUp 0.5s ease ${index * 0.1}s both`,
              transform: hoveredSkill === skill.name ? 'translateY(-15px) scale(1.05)' : 'translateY(0) scale(1)',
              borderColor: hoveredSkill === skill.name ? skill.color : 'rgba(168, 85, 247, 0.3)',
              boxShadow: hoveredSkill === skill.name ? `0 20px 50px ${skill.color}40` : 'none'
            }}
            onMouseEnter={() => setHoveredSkill(skill.name)}
            onMouseLeave={() => setHoveredSkill(null)}
          >
            <div style={{
              fontSize: '3.5rem', 
              marginBottom: '1rem',
              transform: hoveredSkill === skill.name ? 'scale(1.2) rotate(10deg)' : 'scale(1) rotate(0)',
              transition: 'all 0.3s ease',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              {skill.icon}
            </div>
            <div style={{fontWeight: '700', marginBottom: '0.5rem', fontSize: '1.1rem'}}>{skill.name}</div>
            <div style={{
              fontSize: '0.85rem', 
              color: skill.color,
              fontWeight: '600'
            }}>
              {skill.category}
            </div>
          </div>
        ))}
      </div>
      <div style={styles.infoGrid}>
        <div style={styles.infoCard}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-10px)';
            e.currentTarget.style.boxShadow = '0 20px 50px rgba(168, 85, 247, 0.3)';
            e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.6)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.3)';
          }}>
          <div style={{fontSize: '3.5rem', marginBottom: '1rem'}}>📱</div>
          <h3 style={{fontSize: '1.5rem', marginBottom: '1rem', color: '#c084fc'}}>Développement Mobile</h3>
          <p style={{color: '#d1d5db', lineHeight: '1.6'}}>Flutter, Kotlin, Android Studio, Firebase</p>
        </div>
        <div style={styles.infoCard}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-10px)';
            e.currentTarget.style.boxShadow = '0 20px 50px rgba(168, 85, 247, 0.3)';
            e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.6)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.3)';
          }}>
          <div style={{fontSize: '3.5rem', marginBottom: '1rem'}}>💻</div>
          <h3 style={{fontSize: '1.5rem', marginBottom: '1rem', color: '#c084fc'}}>Développement Web</h3>
          <p style={{color: '#d1d5db', lineHeight: '1.6'}}>React, Node.js, Express, HTML/CSS/JS/PHP</p>
        </div>
      </div>
    </section>
  );
}