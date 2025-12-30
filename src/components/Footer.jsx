export default function Footer() {
  const styles = {
    footer: {
      borderTop: '1px solid rgba(168, 85, 247, 0.3)',
      padding: '2.5rem',
      textAlign: 'center',
      color: '#9ca3af',
      background: 'rgba(15, 23, 42, 0.5)',
      marginTop: '4rem'
    },
    text: {
      fontSize: '1rem',
      fontWeight: '500'
    },
    heart: {
      color: '#ec4899',
      animation: 'heartbeat 1.5s ease-in-out infinite'
    }
  };

  return (
    <footer style={styles.footer}>
      <p style={styles.text}>© 2025 Salma Resmy - Développeuse Mobile && web Junior</p>
    </footer>
  );
}