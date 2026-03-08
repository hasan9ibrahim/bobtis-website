import React from 'react';
import { ArrowLeft } from 'lucide-react';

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
  content: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '3rem 2rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: '1rem',
  },
  lastUpdated: {
    color: '#64748b',
    fontSize: '0.95rem',
    marginBottom: '3rem',
  },
  section: {
    background: 'white',
    borderRadius: '16px',
    padding: '2rem',
    marginBottom: '2rem',
    border: '1px solid #e5e7eb',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: '1rem',
  },
  sectionText: {
    color: '#4b5563',
    lineHeight: 1.8,
    fontSize: '1rem',
  },
  list: {
    paddingLeft: '1.5rem',
    color: '#4b5563',
    lineHeight: 1.8,
  },
  listItem: {
    marginBottom: '0.5rem',
  },
  contactBox: {
    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
    borderRadius: '16px',
    padding: '2rem',
    color: 'white',
    textAlign: 'center',
    marginTop: '3rem',
  },
  contactTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
  },
  contactText: {
    opacity: 0.9,
  },
};

function PrivacyPolicy() {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <nav style={styles.nav}>
          <a href="/" style={styles.logo}>bobtis</a>
        </nav>
      </header>

      <div style={styles.content}>
        <h1 style={styles.title}>Privacy Policy</h1>
        <p style={styles.lastUpdated}>Last Updated: March 2024</p>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>1. Introduction</h2>
          <p style={styles.sectionText}>
            At bobtis, we take your privacy seriously. This Privacy Policy explains how we collect, 
            use, disclose, and safeguard your information when you visit our website or use our services. 
            Please read this privacy policy carefully. If you do not agree with the terms of this privacy 
            policy, please do not access the site.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>2. Information We Collect</h2>
          <p style={styles.sectionText}>
            We may collect personal information that you voluntarily provide to us when you:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>Fill out a contact form on our website</li>
            <li style={styles.listItem}>Request a quote or consultation</li>
            <li style={styles.listItem}>Subscribe to our newsletter</li>
            <li style={styles.listItem}>Participate in surveys or promotions</li>
            <li style={styles.listItem}>Contact us via email or phone</li>
          </ul>
          <p style={{...styles.sectionText, marginTop: '1rem'}}>
            The personal information that we collect may include your name, email address, phone number, 
            company name, and any other information you choose to provide.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>3. How We Use Your Information</h2>
          <p style={styles.sectionText}>
            We use the information we collect or receive:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>To respond to your inquiries and fulfill your requests</li>
            <li style={styles.listItem}>To provide you with information about our services</li>
            <li style={styles.listItem}>To improve our website and user experience</li>
            <li style={styles.listItem}>To communicate with you about updates, promotions, and news</li>
            <li style={styles.listItem}>To protect our rights, property, or safety</li>
            <li style={styles.listItem}>To enforce our terms and conditions</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>4. Information Sharing</h2>
          <p style={styles.sectionText}>
            We do not sell, trade, or otherwise transfer your personally identifiable information to 
            outside parties unless we provide you with advance notice. This does not include website 
            hosting partners and other parties who assist us in operating our website, conducting our 
            business, or serving our users, so long as those parties agree to keep this information confidential.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>5. Data Security</h2>
          <p style={styles.sectionText}>
            We implement a variety of security measures to maintain the safety of your personal information. 
            We use industry-standard encryption to protect sensitive information transmitted online. However, 
            no method of transmission over the Internet or electronic storage is 100% secure, so we cannot 
            guarantee absolute security.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>6. Your Rights</h2>
          <p style={styles.sectionText}>
            You have the right to:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>Access the personal information we hold about you</li>
            <li style={styles.listItem}>Request correction of inaccurate data</li>
            <li style={styles.listItem}>Request deletion of your personal data</li>
            <li style={styles.listItem}>Object to processing of your data</li>
            <li style={styles.listItem}>Request restriction of processing</li>
            <li style={styles.listItem}>Request transfer of your data</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>7. Third-Party Links</h2>
          <p style={styles.sectionText}>
            Our website may contain links to third-party websites. We have no control over the content, 
            privacy policies, or practices of any third-party sites. We encourage you to review the 
            privacy policy of every site you visit.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>8. Changes to This Policy</h2>
          <p style={styles.sectionText}>
            We may update our Privacy Policy from time to time. We will notify you of any changes by 
            posting the new Privacy Policy on this page and updating the "Last Updated" date. You 
            are advised to review this Privacy Policy periodically for any changes.
          </p>
        </div>

        <div style={styles.contactBox}>
          <h3 style={styles.contactTitle}>Questions about this Privacy Policy?</h3>
          <p style={styles.contactText}>Contact us at contact@bobtis.com</p>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
