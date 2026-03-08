import React from 'react';
import { ArrowRight, MapPin, Clock, DollarSign, Send } from 'lucide-react';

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
    background: 'linear-gradient(135deg, #059669 0%, #0891b2 100%)',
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
    maxWidth: '600px',
    margin: '0 auto',
    lineHeight: 1.7,
  },
  section: {
    maxWidth: '1000px',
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
  benefitsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginBottom: '4rem',
  },
  benefitCard: {
    background: 'white',
    borderRadius: '12px',
    padding: '1.5rem',
    border: '1px solid #e5e7eb',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  benefitIcon: {
    width: '48px',
    height: '48px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  benefitTitle: {
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '0.25rem',
  },
  benefitText: {
    fontSize: '0.875rem',
    color: '#64748b',
  },
  jobsSection: {
    background: 'white',
    borderRadius: '20px',
    padding: '3rem',
    border: '1px solid #e5e7eb',
  },
  jobsTitle: {
    fontSize: '1.75rem',
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: '2rem',
    textAlign: 'left',
  },
  jobCard: {
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    padding: '1.5rem',
    marginBottom: '1rem',
    transition: 'all 0.2s',
    cursor: 'pointer',
  },
  jobCardHover: {
    borderColor: '#2563eb',
    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.1)',
  },
  jobTitle: {
    fontSize: '1.125rem',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '0.5rem',
  },
  jobMeta: {
    display: 'flex',
    gap: '1.5rem',
    flexWrap: 'wrap',
    marginBottom: '1rem',
  },
  jobMetaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: '#64748b',
    fontSize: '0.875rem',
  },
  jobType: {
    display: 'inline-block',
    background: '#dbeafe',
    color: '#2563eb',
    padding: '0.25rem 0.75rem',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: '600',
  },
  applyButton: {
    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
    color: 'white',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '0.875rem',
    border: 'none',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginTop: '1rem',
  },
  cta: {
    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
    padding: '4rem 2rem',
    textAlign: 'center',
    color: 'white',
    marginTop: '3rem',
    borderRadius: '20px',
  },
  ctaTitle: {
    fontSize: '2rem',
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

function Careers() {
  const benefits = [
    {
      icon: '💰',
      title: 'Competitive Salary',
      text: 'Industry-leading compensation',
      color: '#10b981',
      bg: '#d1fae5',
    },
    {
      icon: '🏥',
      title: 'Health Insurance',
      text: 'Full medical coverage',
      color: '#ef4444',
      bg: '#fee2e2',
    },
    {
      icon: '🏖️',
      title: 'Flexible PTO',
      text: 'Unlimited vacation policy',
      color: '#3b82f6',
      bg: '#dbeafe',
    },
    {
      icon: '🏠',
      title: 'Remote Work',
      text: 'Work from anywhere',
      color: '#8b5cf6',
      bg: '#ede9fe',
    },
    {
      icon: '📚',
      title: 'Learning Budget',
      text: '$2,000/year for courses',
      color: '#f59e0b',
      bg: '#fef3c7',
    },
    {
      icon: '🎮',
      title: 'Fun Culture',
      text: 'Team events & activities',
      color: '#ec4899',
      bg: '#fce7f3',
    },
  ];

  const openPositions = [
    {
      title: 'Senior Frontend Developer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      salary: '$80,000 - $120,000',
    },
    {
      title: 'Backend Developer (Python/FastAPI)',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      salary: '$85,000 - $130,000',
    },
    {
      title: 'Full Stack Developer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      salary: '$90,000 - $140,000',
    },
    {
      title: 'DevOps Engineer',
      department: 'Infrastructure',
      location: 'Remote',
      type: 'Full-time',
      salary: '$95,000 - $145,000',
    },
    {
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'Remote',
      type: 'Full-time',
      salary: '$70,000 - $100,000',
    },
    {
      title: 'Project Manager',
      department: 'Product',
      location: 'Remote',
      type: 'Full-time',
      salary: '$75,000 - $110,000',
    },
  ];

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <nav style={styles.nav}>
          <a href="/" style={styles.logo}>bobtis</a>
        </nav>
      </header>

      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Join Our Team</h1>
        <p style={styles.heroSubtitle}>
          Build the future of software with us. We're looking for talented individuals 
          who are passionate about technology and innovation.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Why Work at bobtis?</h2>
        <p style={styles.sectionSubtitle}>
          We offer competitive benefits and a culture that values innovation, 
          collaboration, and work-life balance.
        </p>
        
        <div style={styles.benefitsGrid}>
          {benefits.map((benefit, index) => (
            <div key={index} style={styles.benefitCard}>
              <div style={{...styles.benefitIcon, background: benefit.bg, fontSize: '1.5rem'}}>
                {benefit.icon}
              </div>
              <div>
                <div style={styles.benefitTitle}>{benefit.title}</div>
                <div style={styles.benefitText}>{benefit.text}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.jobsSection}>
          <h3 style={styles.jobsTitle}>Open Positions</h3>
          
          {openPositions.map((job, index) => (
            <div key={index} style={styles.jobCard}>
              <div style={styles.jobTitle}>{job.title}</div>
              <div style={styles.jobMeta}>
                <span style={styles.jobMetaItem}>
                  <MapPin size={16} /> {job.location}
                </span>
                <span style={styles.jobMetaItem}>
                  <Clock size={16} /> {job.type}
                </span>
                <span style={styles.jobMetaItem}>
                  <DollarSign size={16} /> {job.salary}
                </span>
              </div>
              <span style={styles.jobType}>{job.department}</span>
              <button style={styles.applyButton}>
                Apply Now <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>

        <div style={styles.cta}>
          <h2 style={styles.ctaTitle}>Don't see the right role?</h2>
          <p style={styles.ctaText}>
            We're always looking for talented people. Send us your resume and we'll keep you in mind.
          </p>
          <a href="mailto:careers@bobtis.com" style={styles.ctaButton}>
            Send Your Resume <Send size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}

export default Careers;
