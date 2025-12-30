import { useState } from 'react';

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
    {
      title: 'Pointage',
      tech: 'Flutter • Firebase • REST API',
      desc: 'Réalisation d’une application mobile de pointage avec Flutter et Firebase (authentification, gestion et stockage des données, affichage dynamique)',
      date: '2025',
      icon: '📱',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'Gestion de Stock',
      tech: 'Flutter  • Firebase',
      desc: 'Application mobile professionnelle avec gestion avancée des stocks, scanning de codes-barres et rapports détaillés',
      date: '2025',
      icon: '📦',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      title: 'Services Clients',
      tech: 'Kotlin • XML',
      desc: 'Application Android native offrant une expérience utilisateur fluide avec Material Design et performance optimale',
      date: '2025',
      icon: '👩‍💻',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
      {
      title: 'Scolaria',
      tech: 'Flutter  • Firebase',
      desc: 'Développement d’une application  de produits scolaires avec Flutter et Firebase, incluant l’inscription des utilisateurs, la gestion des livres et fournitures, le suivi des emprunts, ainsi que les opérations CRUD et l’affichage organisé des données pour une utilisation simple',
      date: '2025',
      icon: '📚📏',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    }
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
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: '2rem'
    },
    card: {
      background: 'rgba(30, 41, 59, 0.6)',
      border: '2px solid rgba(168, 85, 247, 0.3)',
      borderRadius: '25px',
      padding: '2.5rem',
      backdropFilter: 'blur(10px)',
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden'
    }
  };

  return (
    <section style={styles.section}>
      <h2 style={styles.h2}>Mes Projets</h2>
      <p style={styles.subtitle}>Portfolio de mes réalisations récentes</p>
      <div style={styles.grid}>
        {projects.map((project, index) => (
          <div 
            key={index} 
            style={{
              ...styles.card,
              animation: `slideInUp 0.6s ease ${index * 0.15}s both`,
              transform: hoveredProject === index ? 'translateY(-15px) scale(1.03)' : 'translateY(0) scale(1)',
              boxShadow: hoveredProject === index ? '0 25px 60px rgba(168, 85, 247, 0.4)' : '0 10px 30px rgba(0, 0, 0, 0.2)',
              borderColor: hoveredProject === index ? 'rgba(168, 85, 247, 0.6)' : 'rgba(168, 85, 247, 0.3)'
            }}
            onMouseEnter={() => setHoveredProject(index)}
            onMouseLeave={() => setHoveredProject(null)}
          >
            <div style={{
              fontSize: '4rem',
              marginBottom: '1.5rem',
              transform: hoveredProject === index ? 'scale(1.2) rotate(10deg)' : 'scale(1) rotate(0)',
              transition: 'all 0.3s ease'
            }}>
              {project.icon}
            </div>
            <h3 style={{fontSize: '1.5rem', marginBottom: '0.8rem', fontWeight: '700'}}>{project.title}</h3>
            <p style={{color: '#c084fc', fontSize: '1rem', marginBottom: '1.2rem', fontWeight: '600'}}>
              {project.tech}
            </p>
            <p style={{color: '#d1d5db', marginBottom: '1.5rem', lineHeight: '1.6'}}>{project.desc}</p>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTop: '1px solid rgba(168, 85, 247, 0.2)',
              paddingTop: '1rem'
            }}>
              <span style={{color: '#9ca3af', fontSize: '0.95rem', fontWeight: '500'}}>{project.date}</span>
              <span style={{
                color: '#c084fc',
                fontSize: '1.5rem',
                transform: hoveredProject === index ? 'translateX(5px)' : 'translateX(0)',
                transition: 'all 0.3s ease'
              }}>
                →
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}