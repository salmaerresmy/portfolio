import { useState } from 'react';

export default function Contact() {
  const [hoveredItem, setHoveredItem] = useState(null);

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
    card: {
      background: 'rgba(30, 41, 59, 0.6)',
      border: '2px solid rgba(168, 85, 247, 0.3)',
      borderRadius: '30px',
      padding: '3.5rem',
      backdropFilter: 'blur(10px)',
      maxWidth: '700px',
      margin: '0 auto',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
    },
    item: {
      display: 'flex',
      alignItems: 'center',
      gap: '1.5rem',
      marginBottom: '2rem',
      padding: '1.5rem',
      borderRadius: '15px',
      transition: 'all 0.3s ease',
      background: 'rgba(168, 85, 247, 0.05)'
    },
    link: {
      color: 'white',
      textDecoration: 'none',
      fontSize: '1.15rem',
      transition: 'all 0.3s ease',
      fontWeight: '500'
    }
  };

  return (
    <section style={styles.section}>
      <h2 style={styles.h2}>Contactez-moi</h2>
      <br />
      <div style={styles.card}>
        <div 
          style={{
            ...styles.item,
            transform: hoveredItem === 'email' ? 'translateX(10px)' : 'translateX(0)',
            background: hoveredItem === 'email' ? 'rgba(168, 85, 247, 0.15)' : 'rgba(168, 85, 247, 0.05)',
            boxShadow: hoveredItem === 'email' ? '0 10px 30px rgba(168, 85, 247, 0.3)' : 'none'
          }}
          onMouseEnter={() => setHoveredItem('email')}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <span style={{fontSize: '2rem'}}>✉️</span>
          <a href="mailto:salmaerresmy@gmail.com" style={styles.link}
            onMouseEnter={(e) => e.target.style.color = '#c084fc'}
            onMouseLeave={(e) => e.target.style.color = 'white'}>
            salmaerresmy@gmail.com
          </a>
        </div>
        <div 
          style={{
            ...styles.item,
            transform: hoveredItem === 'github' ? 'translateX(10px)' : 'translateX(0)',
            background: hoveredItem === 'github' ? 'rgba(168, 85, 247, 0.15)' : 'rgba(168, 85, 247, 0.05)',
            boxShadow: hoveredItem === 'github' ? '0 10px 30px rgba(168, 85, 247, 0.3)' : 'none'
          }}
          onMouseEnter={() => setHoveredItem('github')}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <span style={{fontSize: '2rem'}}><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <path fill="currentColor" d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.36 6.85 9.72.5.1.68-.22.68-.49 0-.24-.01-.86-.01-1.69-2.79.62-3.38-1.19-3.38-1.19-.45-1.17-1.11-1.48-1.11-1.48-.91-.63.07-.62.07-.62 1 .07 1.52 1.06 1.52 1.06 .9 1.56 2.36 1.11 2.94 .85 .09-.67 .35-1.11 .64-1.37 -2.23-.26 -4.57-1.14 -4.57-5.08 0 -1.12 .39-2.03 1.03-2.74 -.1-.26 -.45-1.3 .1-2.71 0 0 .84-.27 2.75 1.04 .8-.23 1.65-.35 2.5-.35s1.7 .12 2.5 .35c1.91-1.31 2.75-1.04 2.75-1.04 .56 1.41 .21 2.45 .1 2.71 .64 .71 1.03 1.62 1.03 2.74 0 3.95 -2.35 4.81 -4.59 5.07 .36 .32 .68 .95 .68 1.92 0 1.39-.01 2.51-.01 2.85 0 .27 .18 .6 .69 .49 3.98 -1.36 6.84 -5.2 6.84 -9.72C22 6.58 17.52 2 12 2Z"/>
</svg>
</span>
          <a href="https://github.com/salmaerresmy" target="_blank" rel="noopener noreferrer"
            style={styles.link}
            onMouseEnter={(e) => e.target.style.color = '#c084fc'}
            onMouseLeave={(e) => e.target.style.color = 'white'}>
            github.com/salmaerresmy
          </a>
        </div>
        <div 
          style={{
            ...styles.item,
            transform: hoveredItem === 'linkedin' ? 'translateX(10px)' : 'translateX(0)',
            background: hoveredItem === 'linkedin' ? 'rgba(168, 85, 247, 0.15)' : 'rgba(168, 85, 247, 0.05)',
            boxShadow: hoveredItem === 'linkedin' ? '0 10px 30px rgba(168, 85, 247, 0.3)' : 'none'
          }}
          onMouseEnter={() => setHoveredItem('linkedin')}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <span style={{fontSize: '2rem'}}>💼</span>
          <a href="https://www.linkedin.com/in/salma-resmy-a9034a2a4" target="_blank" rel="noopener noreferrer"
            style={styles.link}
            onMouseEnter={(e) => e.target.style.color = '#c084fc'}
            onMouseLeave={(e) => e.target.style.color = 'white'}>
            LinkedIn Profile
          </a>
        </div>
        <div style={{
          marginTop: '2.5rem',
          paddingTop: '2rem',
          borderTop: '2px solid rgba(168, 85, 247, 0.2)',
          textAlign: 'center',
          color: '#d1d5db'
        }}>
          <p style={{fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'}}>
        
          </p>
        </div>
      </div>
    </section>
  );
}