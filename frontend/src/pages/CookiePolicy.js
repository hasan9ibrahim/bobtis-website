import React from 'react';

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
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '1rem',
  },
  th: {
    textAlign: 'left',
    padding: '1rem',
    background: '#f1f5f9',
    borderBottom: '2px solid #e5e7eb',
    fontWeight: '600',
    color: '#1e293b',
  },
  td: {
    padding: '1rem',
    borderBottom: '1px solid #e5e7eb',
    color: '#4b5563',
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

function CookiePolicy() {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <nav style={styles.nav}>
          <a href="/" style={styles.logo}>bobtis</a>
        </nav>
      </header>

      <div style={styles.content}>
        <h1 style={styles.title}>Cookie Policy</h1>
        <p style={styles.lastUpdated}>Last Updated: March 2024</p>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>1. What Are Cookies</h2>
          <p style={styles.sectionText}>
            Cookies are small text files that are placed on your computer or mobile device when you 
            visit a website. They are widely used to make websites work more efficiently and provide 
            information to the owners of the site. Cookies allow websites to recognize your device and 
            remember information about your visit, such as your preferred language, login information, 
            and other settings.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>2. How We Use Cookies</h2>
          <p style={styles.sectionText}>
            We use cookies for the following purposes:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}><strong>Essential Cookies:</strong> Required for the website to function properly</li>
            <li style={styles.listItem}><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website</li>
            <li style={styles.listItem}><strong>Functional Cookies:</strong> Enable enhanced functionality and personalization</li>
            <li style={styles.listItem}><strong>Marketing Cookies:</strong> Used to track visitors across websites for advertising purposes</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>3. Types of Cookies We Use</h2>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Cookie Type</th>
                <th style={styles.th}>Purpose</th>
                <th style={styles.th}>Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={styles.td}>Session Cookies</td>
                <td style={styles.td}>To keep you logged in during your visit</td>
                <td style={styles.td}>Session</td>
              </tr>
              <tr>
                <td style={styles.td}>Analytics Cookies</td>
                <td style={styles.td}>To analyze site traffic and improve our service</td>
                <td style={styles.td}>1 year</td>
              </tr>
              <tr>
                <td style={styles.td}>Preference Cookies</td>
                <td style={styles.td}>To remember your settings and preferences</td>
                <td style={styles.td}>1 year</td>
              </tr>
              <tr>
                <td style={styles.td}>Security Cookies</td>
                <td style={styles.td}>To enhance security and prevent fraud</td>
                <td style={styles.td}>1 year</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>4. Third-Party Cookies</h2>
          <p style={styles.sectionText}>
            Some cookies are placed by third-party services that appear on our pages. We do not 
            control these cookies. The third parties include:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}><strong>Google Analytics:</strong> For website traffic analysis</li>
            <li style={styles.listItem}><strong>Social Media Platforms:</strong> For sharing and engagement features</li>
            <li style={styles.listItem}><strong>Payment Processors:</strong> For secure payment processing</li>
          </ul>
          <p style={{...styles.sectionText, marginTop: '1rem'}}>
            We recommend reviewing the privacy policies of these third parties to understand how they 
            use cookies.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>5. Managing Cookies</h2>
          <p style={styles.sectionText}>
            You have the right to decide whether to accept or reject cookies. You can manage your 
            cookie preferences in the following ways:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}><strong>Browser Settings:</strong> Most web browsers allow you to control cookies through their settings</li>
            <li style={styles.listItem}><strong>Opt-Out Links:</strong> You can opt out of specific third-party cookies</li>
            <li style={styles.listItem}><strong>Privacy Tools:</strong> Use privacy-focused browsers or extensions</li>
          </ul>
          <p style={{...styles.sectionText, marginTop: '1rem'}}>
            Please note that if you choose to block essential cookies, some parts of our website may 
            not function properly.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>6. Cookie Categories Explained</h2>
          <p style={styles.sectionText}>
            <strong>Strictly Necessary Cookies:</strong> These are essential for the website to function. 
            They include, for example, cookies that enable you to log into secure areas of our website.
          </p>
          <p style={{...styles.sectionText, marginTop: '1rem'}}>
            <strong>Performance/Analytics Cookies:</strong> These help us understand how visitors 
            interact with our website by collecting and reporting information anonymously.
          </p>
          <p style={{...styles.sectionText, marginTop: '1rem'}}>
            <strong>Functionality Cookies:</strong> These allow the website to remember choices you 
            make (like language or region) and provide enhanced, more personal features.
          </p>
          <p style={{...styles.sectionText, marginTop: '1rem'}}>
            <strong>Targeting/Marketing Cookies:</strong> These are used to track your browsing 
            habits to enable us to show advertising that is more relevant to you.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>7. Updates to This Policy</h2>
          <p style={styles.sectionText}>
            We may update this Cookie Policy from time to time to reflect changes in our practices 
            or for operational, legal, or regulatory reasons. We will post any changes on this 
            page and update the "Last Updated" date at the top of this policy.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>8. Contact Us</h2>
          <p style={styles.sectionText}>
            If you have any questions about our use of cookies or this Cookie Policy, please contact us at:
          </p>
          <p style={{...styles.sectionText, marginTop: '0.5rem', fontWeight: '600'}}>
            Email: contact@bobtis.com
          </p>
        </div>

        <div style={styles.contactBox}>
          <h3 style={styles.contactTitle}>Questions about cookies?</h3>
          <p style={styles.contactText}>We'd love to hear from you. Contact us at contact@bobtis.com</p>
        </div>
      </div>
    </div>
  );
}

export default CookiePolicy;
