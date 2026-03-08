import React from 'react';
import { ArrowRight, Code, Smartphone, Cloud, Palette, Users, Zap, Shield, Clock } from 'lucide-react';

const styles = {
  container: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    minHeight: '100vh',
    background: '#f8fafc',
    paddingTop: '80px',
  },
  header: {
    background: 'white',
    borderBottom: '1px solid #e5e7eb',
    padding: '1rem 0',
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
  },
  nav: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '1.75rem',
    fontWeight: '800',
    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    textDecoration: 'none',
  },
  hero: {
    background: 'linear-gradient(135deg, #1e3a8a 0%, #4c1d95 100%)',
    padding: '6rem 2rem',
    textAlign: 'center',
    color: 'white',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: '800',
    marginBottom: '1.5rem',
    letterSpacing: '-0.02em',
  },
  heroSubtitle: {
    fontSize: '1.25rem',
    opacity: 0.9,
    maxWidth: '700px',
    margin: '0 auto',
    lineHeight: 1.7,
  },
  section: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '5rem 2rem',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: '1rem',
    textAlign: 'center',
  },
  sectionSubtitle: {
    fontSize: '1.125rem',
    color: '#64748b',
    maxWidth: '600px',
    margin: '0 auto 3rem',
    textAlign: 'center',
    lineHeight: 1.7,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  card: {
    background: 'white',
    borderRadius: '16px',
    padding: '2rem',
    border: '1px solid #e5e7eb',
  },
  cardIcon: {
    width: '60px',
    height: '60px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1.5rem',
  },
  cardTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '0.75rem',
  },
  cardText: {
    color: '#64748b',
    lineHeight: 1.7,
  },
  stats: {
    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
    padding: '4rem 2rem',
  },
  statsGrid: {
    maxWidth: '1000px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '2rem',
    textAlign: 'center',
  },
  statNumber: {
    fontSize: '3rem',
    fontWeight: '800',
    color: 'white',
  },
  statLabel: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: '1rem',
  },
  team: {
    background: 'white',
  },
  teamCard: {
    textAlign: 'center',
    padding: '2rem',
  },
  teamAvatar: {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
    margin: '0 auto 1.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '3rem',
  },
  teamName: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '0.25rem',
  },
  teamRole: {
    color: '#64748b',
    fontSize: '0.95rem',
  },
  cta: {
    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
    padding: '5rem 2rem',
    textAlign: 'center',
    color: 'white',
  },
  ctaTitle: {
    fontSize: '2.5rem',
    fontWeight: '700',
    marginBottom: '1rem',
  },
  ctaText: {
    fontSize: '1.125rem',
    opacity: 0.9,
    marginBottom: '2rem',
  },
  ctaButton: {
    background: 'white',
    color: '#2563eb',
    padding: '1rem 2rem',
    borderRadius: '10px',
    fontWeight: '600',
    fontSize: '1rem',
    border: 'none',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    textDecoration: 'none',
  },
};

function AboutUs() {
  const values = [
    {
      icon: <Zap size={28} />,
      title: 'Innovation',
      text: 'We constantly push boundaries to deliver cutting-edge solutions that keep our clients ahead of the curve.',
      color: '#f59e0b',
      bg: '#fef3c7',
    },
    {
      icon: <Shield size={28} />,
      title: 'Trust & Security',
      text: 'We build lasting relationships through transparency, honesty, and robust security practices.',
      color: '#10b981',
      bg: '#d1fae5',
    },
    {
      icon: <Users size={28} />,
      title: 'Collaboration',
      text: 'We work as an extension of your team, ensuring seamless communication and alignment.',
      color: '#3b82f6',
      bg: '#dbeafe',
    },
    {
      icon: <Clock size={28} />,
      title: 'Timely Delivery',
      text: 'We respect deadlines and deliver projects on time, every time, without compromising quality.',
      color: '#8b5cf6',
      bg: '#ede9fe',
    },
  ];

  const stats = [
    { number: '150+', label: 'Projects Completed' },
    { number: '50+', label: 'Happy Clients' },
    { number: '5+', label: 'Years Experience' },
    { number: '98%', label: 'Client Satisfaction' },
  ];

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <nav style={styles.nav}>
          <a href="/" style={styles.logo}>bobtis</a>
        </nav>
      </header>

      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>About bobtis</h1>
        <p style={styles.heroSubtitle}>
          We're a team of passionate technologists dedicated to transforming 
          businesses through innovative software solutions.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Our Mission</h2>
        <p style={styles.sectionSubtitle}>
          To empower businesses with technology that drives growth, efficiency, and innovation.
        </p>
        
        <div style={styles.grid}>
          <div style={styles.card}>
            <div style={{...styles.cardIcon, background: '#dbeafe'}}>
              <Code size={28} color="#3b82f6" />
            </div>
            <h3 style={styles.cardTitle}>Build</h3>
            <p style={styles.cardText}>
              Create robust, scalable applications tailored to your unique business needs using 
              modern technologies and best practices.
            </p>
          </div>
          <div style={styles.card}>
            <div style={{...styles.cardIcon, background: '#d1fae5'}}>
              <Smartphone size={28} color="#10b981" />
            </div>
            <h3 style={styles.cardTitle}>Innovate</h3>
            <p style={styles.cardText}>
              Transform your ideas into reality with creative solutions that set you apart 
              from the competition.
            </p>
          </div>
          <div style={styles.card}>
            <div style={{...styles.cardIcon, background: '#ede9fe'}}>
              <Cloud size={28} color="#8b5cf6" />
            </div>
            <h3 style={styles.cardTitle}>Scale</h3>
            <p style={styles.cardText}>
              Grow your business with flexible solutions that adapt to your evolving needs 
              and handle increased demand.
            </p>
          </div>
        </div>
      </section>

      <section style={styles.stats}>
        <div style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index}>
              <div style={styles.statNumber}>{stat.number}</div>
              <div style={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{...styles.section, background: '#f8fafc'}}>
        <h2 style={styles.sectionTitle}>Our Values</h2>
        <p style={styles.sectionSubtitle}>
          The principles that guide everything we do
        </p>
        
        <div style={styles.grid}>
          {values.map((value, index) => (
            <div key={index} style={styles.card}>
              <div style={{...styles.cardIcon, background: value.bg, color: value.color}}>
                {value.icon}
              </div>
              <h3 style={styles.cardTitle}>{value.title}</h3>
              <p style={styles.cardText}>{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={styles.cta}>
        <h2 style={styles.ctaTitle}>Ready to Work Together?</h2>
        <p style={styles.ctaText}>
          Let's discuss how we can help transform your business.
        </p>
        <a href="/contact-page" style={styles.ctaButton}>
          Get in Touch <ArrowRight size={20} />
        </a>
      </section>
    </div>
  );
}

export default AboutUs;
