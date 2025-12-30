import { useState, useEffect } from 'react';

export default function Navbar({ activeSection, setActiveSection }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const styles = {
    nav: {
      position: 'fixed',
      top: 0,
      width: '100%',
      background: scrolled ? 'rgba(15, 23, 42, 0.95)' : 'rgba(15, 23, 42, 0.7)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(168, 85, 247, 0.3)',
      zIndex: 1000,
      transition: 'all 0.3s ease',
      boxShadow: scrolled ? '0 10px 30px rgba(168, 85, 247, 0.2)' : 'none'
    },
    navContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    logo: {
      fontSize: '1.8rem',
      fontWeight: 'bold',
      background: 'linear-gradient(135deg, #c084fc, #f9a8d4, #60a5fa)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      cursor: 'pointer',
      animation: 'pulse 2s ease-in-out infinite'
    },
    navLinks: {
      display: 'flex',
      gap: '2rem'
    },
    navButton: {
      background: 'none',
      border: 'none',
      color: '#d1d5db',
      cursor: 'pointer',
      fontSize: '1rem',
      fontWeight: '500',
      textTransform: 'capitalize',
      transition: 'all 0.3s ease',
      position: 'relative',
      padding: '0.5rem 0'
    }
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.navContainer}>
        <div style={styles.logo} onClick={() => setActiveSection('home')}>SR</div>
        <div style={styles.navLinks}>
          {['home', 'skills', 'projects', 'contact'].map((section) => (
            <button
              key={section}
              onClick={() => setActiveSection(section)}
              style={{
                ...styles.navButton,
                color: activeSection === section ? '#c084fc' : '#d1d5db',
                transform: activeSection === section ? 'translateY(-2px)' : 'translateY(0)'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = '#c084fc';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.color = activeSection === section ? '#c084fc' : '#d1d5db';
                e.target.style.transform = activeSection === section ? 'translateY(-2px)' : 'translateY(0)';
              }}
            >
              {section}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}