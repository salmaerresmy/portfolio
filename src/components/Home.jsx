

export default function Home() {
  const styles = {
    section: {
      padding: '10rem 2rem 5rem',
      maxWidth: '1200px',
      margin: '0 auto',
      minHeight: '90vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      animation: 'fadeIn 1s ease',
      opacity: 1
    },
    heroAvatar: {
      width: '150px',
      height: '150px',
      margin: '0 auto 2rem',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #c084fc, #ec4899, #f59e0b)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '3rem',
      fontWeight: 'bold',
      boxShadow: '0 20px 60px rgba(168, 85, 247, 0.5)',
      animation: 'float 3s ease-in-out infinite',
      border: '4px solid rgba(255, 255, 255, 0.1)'
    },
    h1: {
      fontSize: '4rem',
      textAlign: 'center',
      marginBottom: '1rem',
      background: 'linear-gradient(135deg, #ffffff, #c084fc)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      animation: 'fadeInUp 0.8s ease 0.2s both'
    },
    subtitle: {
      fontSize: '2rem',
      color: '#c084fc',
      textAlign: 'center',
      marginBottom: '1.5rem',
      animation: 'fadeInUp 0.8s ease 0.4s both'
    },
    description: {
      fontSize: '1.2rem',
      color: '#d1d5db',
      textAlign: 'center',
      maxWidth: '700px',
      margin: '0 auto 2rem',
      lineHeight: '1.8',
      animation: 'fadeInUp 0.8s ease 0.6s both'
    },
    socialLinks: {
      display: 'flex',
      gap: '1.5rem',
      justifyContent: 'center',
      marginTop: '2rem',
      animation: 'fadeInUp 0.8s ease 0.8s both'
    },
    socialLink: {
      width: '60px',
      height: '60px',
      background: 'linear-gradient(135deg, #7c3aed, #ec4899)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      textDecoration: 'none',
      transition: 'all 0.3s ease',
      fontSize: '1.8rem',
      boxShadow: '0 10px 25px rgba(124, 58, 237, 0.4)'
    }
  };

  return (
    <section style={styles.section}>
      <div style={styles.heroAvatar}>SR</div>
      <h1 style={styles.h1}>Salma Resmy</h1>
      <p style={styles.subtitle}>✨ Développeuse Mobile && Web Junior ✨</p>
      <p style={styles.description}>
      Passionnée par le développement mobile et web, 
      je crée des applications performantes,
       modernes et élégantes qui transforment les idées en réalité.
      </p>
      <div style={styles.socialLinks}>
        <a href="https://github.com/salmaerresmy" target="_blank" rel="noopener noreferrer"
          style={styles.socialLink}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-10px) rotate(10deg) scale(1.1)';
            e.target.style.boxShadow = '0 20px 40px rgba(124, 58, 237, 0.6)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0) rotate(0) scale(1)';
            e.target.style.boxShadow = '0 10px 25px rgba(124, 58, 237, 0.4)';
          }}>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <path fill="currentColor" d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.36 6.85 9.72.5.1.68-.22.68-.49 0-.24-.01-.86-.01-1.69-2.79.62-3.38-1.19-3.38-1.19-.45-1.17-1.11-1.48-1.11-1.48-.91-.63.07-.62.07-.62 1 .07 1.52 1.06 1.52 1.06 .9 1.56 2.36 1.11 2.94 .85 .09-.67 .35-1.11 .64-1.37 -2.23-.26 -4.57-1.14 -4.57-5.08 0 -1.12 .39-2.03 1.03-2.74 -.1-.26 -.45-1.3 .1-2.71 0 0 .84-.27 2.75 1.04 .8-.23 1.65-.35 2.5-.35s1.7 .12 2.5 .35c1.91-1.31 2.75-1.04 2.75-1.04 .56 1.41 .21 2.45 .1 2.71 .64 .71 1.03 1.62 1.03 2.74 0 3.95 -2.35 4.81 -4.59 5.07 .36 .32 .68 .95 .68 1.92 0 1.39-.01 2.51-.01 2.85 0 .27 .18 .6 .69 .49 3.98 -1.36 6.84 -5.2 6.84 -9.72C22 6.58 17.52 2 12 2Z"/>
</svg>

        </a>
        <a href="https://www.linkedin.com/in/salma-resmy-a9034a2a4" target="_blank" rel="noopener noreferrer"
          style={styles.socialLink}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-10px) rotate(10deg) scale(1.1)';
            e.target.style.boxShadow = '0 20px 40px rgba(124, 58, 237, 0.6)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0) rotate(0) scale(1)';
            e.target.style.boxShadow = '0 10px 25px rgba(124, 58, 237, 0.4)';
          }}>
          💼
        </a>
        <a href="mailto:salmaerresmy@gmail.com"
          style={styles.socialLink}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-10px) rotate(10deg) scale(1.1)';
            e.target.style.boxShadow = '0 20px 40px rgba(124, 58, 237, 0.6)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0) rotate(0) scale(1)';
            e.target.style.boxShadow = '0 10px 25px rgba(124, 58, 237, 0.4)';
          }}>
          ✉️
        </a>
      </div>
    </section>
  );
}