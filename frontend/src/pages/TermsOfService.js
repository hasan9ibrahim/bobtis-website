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

function TermsOfService() {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <nav style={styles.nav}>
          <a href="/" style={styles.logo}>bobtis</a>
        </nav>
      </header>

      <div style={styles.content}>
        <h1 style={styles.title}>Terms of Service</h1>
        <p style={styles.lastUpdated}>Last Updated: March 2024</p>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>1. Acceptance of Terms</h2>
          <p style={styles.sectionText}>
            By accessing and using the bobtis website and services, you accept and agree to be bound 
            by the terms and provision of this agreement. Additionally, when using bobtis services, 
            you shall be subject to any posted guidelines or rules applicable to such services.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>2. Description of Service</h2>
          <p style={styles.sectionText}>
            bobtis provides users with access to a rich collection of resources, including various 
            communications tools, forums, shopping services, personalized content, and branded 
            programming through its network of properties. You also understand and agree that the 
            service may include advertisements and that these advertisements are necessary for bobtis 
            to provide the service.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>3. Your Registration Obligations</h2>
          <p style={styles.sectionText}>
            In consideration of your use of the Service, you agree to: (a) provide true, accurate, 
            current, and complete information about yourself as prompted by the Service's registration 
            form and (b) maintain and promptly update the registration data to keep it true, accurate, 
            current, and complete. If you provide any information that is untrue, inaccurate, not current, 
            or incomplete, bobtis has the right to suspend or terminate your account and refuse any and 
            all current or future use of the Service.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>4. Privacy Policy</h2>
          <p style={styles.sectionText}>
            Registration data and certain other information about you is subject to our Privacy Policy. 
            You understand that through your use of the Service, you consent to the collection and use 
            of this information, including the transfer of this information to other countries for 
            storage, processing, and use.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>5. User Conduct</h2>
          <p style={styles.sectionText}>
            You agree not to use the Service to:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>Upload, post, email, transmit, or otherwise make available any content that is unlawful, harmful, threatening, abusive, harassing, tortious, defamatory, vulgar, obscene, libelous, invasive of another's privacy, hateful, or racially, ethnically, or otherwise objectionable</li>
            <li style={styles.listItem}>Harm minors in any way</li>
            <li style={styles.listItem}>Impersonate any person or entity, including, but not limited to, a bobtis official, forum leader, guide, or host, or falsely state or otherwise misrepresent your affiliation with a person or entity</li>
            <li style={styles.listItem}>Forge headers or otherwise manipulate identifiers in order to disguise the origin of any content transmitted through the Service</li>
            <li style={styles.listItem}>Upload, post, email, transmit, or otherwise make available any content that you do not have a right to make available under any law or under contractual or fiduciary relationships</li>
            <li style={styles.listItem}>Upload, post, email, transmit, or otherwise make available any content that infringes any patent, trademark, trade secret, copyright, or other proprietary rights of any party</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>6. Modifications to Service</h2>
          <p style={styles.sectionText}>
            bobtis reserves the right at any time and from time to time to modify or discontinue, 
            temporarily or permanently, the Service (or any part thereof) with or without notice. 
            You agree that bobtis shall not be liable to you or to any third party for any modification, 
            suspension, or discontinuance of the Service.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>7. Termination</h2>
          <p style={styles.sectionText}>
            You agree that bobtis, in its sole discretion, may terminate your password, account (or any 
            part thereof), or use of the Service, and remove and discard any content within the Service, 
            for any reason, including, without limitation, for lack of use or if bobtis believes that 
            you have violated or acted inconsistently with the letter or spirit of this Terms of Service.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>8. Limitation of Liability</h2>
          <p style={styles.sectionText}>
            You expressly understand and agree that bobtis shall not be liable for any indirect, incidental, 
            special, consequential, or exemplary damages, including but not limited to, damages for loss 
            of profits, goodwill, use, data, or other intangible losses (even if bobtis has been advised 
            of the possibility of such damages), resulting from: (i) the use or the inability to use the 
            service; (ii) the cost of procurement of substitute goods and services resulting from any 
            goods, data, information, or services purchased or obtained or messages received or 
            transactions entered into through or from the service.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>9. Intellectual Property Rights</h2>
          <p style={styles.sectionText}>
            The Service and all materials therein or transferred thereby, including, without limitation, 
            software, images, text, graphics, logos, patents, trademarks, service marks, copyrights, 
            photographs, audio, videos, music, and all Intellectual Property Rights related thereto, 
            are the exclusive property of bobtis and its licensors. Except as explicitly provided herein, 
            nothing in this Agreement shall be deemed to create a license in or under any such 
            Intellectual Property Rights.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>10. Governing Law</h2>
          <p style={styles.sectionText}>
            These Terms shall be governed by and construed in accordance with the laws of the jurisdiction 
            in which bobtis operates, without regard to its conflict of law provisions. You and bobtis 
            agree to submit to the exclusive jurisdiction of the courts located within that jurisdiction.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>11. Changes to Terms</h2>
          <p style={styles.sectionText}>
            bobtis reserves the right, at its sole discretion, to change, modify, add, or remove portions 
            of these Terms at any time. It is your responsibility to check these Terms periodically for 
            changes. Your continued use of the Service following the posting of changes will mean that 
            you accept and agree to the changes.
          </p>
        </div>

        <div style={styles.contactBox}>
          <h3 style={styles.contactTitle}>Questions about these Terms?</h3>
          <p style={styles.contactText}>Contact us at contact@bobtis.com</p>
        </div>
      </div>
    </div>
  );
}

export default TermsOfService;
