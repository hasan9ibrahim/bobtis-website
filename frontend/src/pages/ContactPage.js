import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, Clock, CheckCircle, MessageSquare } from 'lucide-react';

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
    padding: '4rem 2rem',
    textAlign: 'center',
    color: 'white',
  },
  heroTitle: {
    fontSize: '3rem',
    fontWeight: '800',
    marginBottom: '1rem',
  },
  heroSubtitle: {
    fontSize: '1.125rem',
    opacity: 0.9,
    maxWidth: '600px',
    margin: '0 auto',
  },
  content: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '4rem 2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.5fr',
    gap: '4rem',
  },
  infoSection: {
    marginBottom: '3rem',
  },
  infoTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: '1.5rem',
  },
  infoCard: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '1rem',
    marginBottom: '1.5rem',
  },
  infoIcon: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: '0.875rem',
    color: '#64748b',
    marginBottom: '0.25rem',
  },
  infoValue: {
    fontSize: '1rem',
    fontWeight: '500',
    color: '#0f172a',
  },
  hoursCard: {
    background: 'white',
    borderRadius: '16px',
    padding: '1.5rem',
    border: '1px solid #e5e7eb',
  },
  hoursTitle: {
    fontSize: '1.125rem',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  hoursList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  hoursItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '0.5rem 0',
    borderBottom: '1px solid #f1f5f9',
    color: '#4b5563',
  },
  formCard: {
    background: 'white',
    borderRadius: '20px',
    padding: '2.5rem',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
    border: '1px solid #e5e7eb',
  },
  formTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: '0.5rem',
  },
  formSubtitle: {
    color: '#64748b',
    marginBottom: '2rem',
  },
  formGroup: {
    marginBottom: '1.5rem',
  },
  formLabel: {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '0.5rem',
  },
  formInput: {
    width: '100%',
    padding: '0.875rem 1rem',
    borderRadius: '10px',
    border: '2px solid #e5e7eb',
    fontSize: '1rem',
    transition: 'border-color 0.2s',
    outline: 'none',
  },
  formSelect: {
    width: '100%',
    padding: '0.875rem 1rem',
    borderRadius: '10px',
    border: '2px solid #e5e7eb',
    fontSize: '1rem',
    background: 'white',
    cursor: 'pointer',
    outline: 'none',
  },
  formTextarea: {
    width: '100%',
    padding: '0.875rem 1rem',
    borderRadius: '10px',
    border: '2px solid #e5e7eb',
    fontSize: '1rem',
    minHeight: '150px',
    resize: 'vertical',
    outline: 'none',
    fontFamily: 'inherit',
  },
  submitBtn: {
    width: '100%',
    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
    color: 'white',
    padding: '1rem 2rem',
    borderRadius: '10px',
    fontWeight: '600',
    fontSize: '1rem',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    transition: 'all 0.3s',
  },
  successBox: {
    background: '#ecfdf5',
    border: '1px solid #a7f3d0',
    borderRadius: '12px',
    padding: '2rem',
    textAlign: 'center',
  },
  successIcon: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    background: '#10b981',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1rem',
    color: 'white',
  },
  successTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#047857',
    marginBottom: '0.5rem',
  },
  successText: {
    color: '#065f46',
  },
  errorBox: {
    background: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: '8px',
    padding: '1rem',
    marginBottom: '1.5rem',
    color: '#dc2626',
    fontSize: '0.9rem',
  },
  faq: {
    background: 'white',
    marginTop: '4rem',
    borderRadius: '20px',
    padding: '3rem',
    border: '1px solid #e5e7eb',
  },
  faqTitle: {
    fontSize: '1.75rem',
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: '2rem',
    textAlign: 'center',
  },
  faqItem: {
    borderBottom: '1px solid #e5e7eb',
    paddingBottom: '1.5rem',
    marginBottom: '1.5rem',
  },
  faqQuestion: {
    fontSize: '1.125rem',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '0.5rem',
  },
  faqAnswer: {
    color: '#64748b',
    lineHeight: 1.7,
  },
};

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceType: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/api/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', company: '', serviceType: '', message: '' });
      } else {
        setError('Failed to send message. Please try again.');
      }
    } catch (err) {
      setError('Connection error. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const serviceOptions = [
    'Web Development',
    'Mobile Applications',
    'E-commerce Solutions',
    'Restaurant Software',
    'Retail Software',
    'Telecom Solutions',
    'Cloud Solutions',
    'UI/UX Design',
    'Other'
  ];

  const faqs = [
    {
      question: 'How long does it take to complete a project?',
      answer: 'Project timelines vary based on complexity. A simple website typically takes 2-4 weeks, while complex enterprise solutions may take 2-6 months. We\'ll provide a detailed timeline during our initial consultation.'
    },
    {
      question: 'What information do you need to provide a quote?',
      answer: 'To give you an accurate quote, we need to understand your project requirements, desired features, timeline, and any specific technical preferences. The more details you provide, the better!'
    },
    {
      question: 'Do you offer ongoing support and maintenance?',
      answer: 'Yes! We offer flexible maintenance and support packages to keep your software running smoothly after launch. This includes updates, security patches, and feature enhancements.'
    },
    {
      question: 'Can you work with our existing systems?',
      answer: 'Absolutely. We have experience integrating with various third-party systems and legacy platforms. We\'ll assess your current infrastructure and recommend the best approach.'
    }
  ];

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <nav style={styles.nav}>
          <a href="/" style={styles.logo}>bobtis</a>
        </nav>
      </header>

      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Contact Us</h1>
        <p style={styles.heroSubtitle}>
          Have a project in mind? Let's discuss how we can help bring your vision to life.
        </p>
      </section>

      <div style={styles.content}>
        <div style={styles.grid}>
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div style={styles.infoSection}>
              <h2 style={styles.infoTitle}>Get in Touch</h2>
              
              <div style={styles.infoCard}>
                <div style={{...styles.infoIcon, background: '#dbeafe'}}>
                  <Mail size={22} color="#2563eb" />
                </div>
                <div style={styles.infoContent}>
                  <div style={styles.infoLabel}>Email</div>
                  <div style={styles.infoValue}>contact@bobtis.com</div>
                </div>
              </div>

              <div style={styles.infoCard}>
                <div style={{...styles.infoIcon, background: '#d1fae5'}}>
                  <Phone size={22} color="#10b981" />
                </div>
                <div style={styles.infoContent}>
                  <div style={styles.infoLabel}>Phone</div>
                  <div style={styles.infoValue}>+1 (555) 123-4567</div>
                </div>
              </div>

              <div style={styles.infoCard}>
                <div style={{...styles.infoIcon, background: '#ede9fe'}}>
                  <MapPin size={22} color="#8b5cf6" />
                </div>
                <div style={styles.infoContent}>
                  <div style={styles.infoLabel}>Location</div>
                  <div style={styles.infoValue}>123 Tech Street, Silicon Valley, CA</div>
                </div>
              </div>
            </div>

            <div style={styles.hoursCard}>
              <h3 style={styles.hoursTitle}>
                <Clock size={20} /> Business Hours
              </h3>
              <ul style={styles.hoursList}>
                <li style={styles.hoursItem}>
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </li>
                <li style={styles.hoursItem}>
                  <span>Saturday</span>
                  <span>10:00 AM - 2:00 PM</span>
                </li>
                <li style={{...styles.hoursItem, borderBottom: 'none'}}>
                  <span>Sunday</span>
                  <span>Closed</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div style={styles.formCard}>
              <h2 style={styles.formTitle}>Send us a Message</h2>
              <p style={styles.formSubtitle}>Fill out the form below and we'll get back to you within 24 hours.</p>

              {submitted ? (
                <div style={styles.successBox}>
                  <div style={styles.successIcon}>
                    <CheckCircle size={32} />
                  </div>
                  <h3 style={styles.successTitle}>Message Sent!</h3>
                  <p style={styles.successText}>
                    Thank you for reaching out. We'll review your message and get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {error && <div style={styles.errorBox}>{error}</div>}

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div style={styles.formGroup}>
                      <label style={styles.formLabel}>Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        style={styles.formInput}
                        required
                        placeholder="John Doe"
                      />
                    </div>
                    <div style={styles.formGroup}>
                      <label style={styles.formLabel}>Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        style={styles.formInput}
                        required
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div style={styles.formGroup}>
                      <label style={styles.formLabel}>Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        style={styles.formInput}
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                    <div style={styles.formGroup}>
                      <label style={styles.formLabel}>Company</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        style={styles.formInput}
                        placeholder="Your Company"
                      />
                    </div>
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Service Interested In *</label>
                    <select
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      style={styles.formSelect}
                      required
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      style={styles.formTextarea}
                      required
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    style={{
                      ...styles.submitBtn,
                      opacity: loading ? 0.7 : 1,
                      cursor: loading ? 'not-allowed' : 'pointer'
                    }}
                    disabled={loading}
                  >
                    {loading ? 'Sending...' : <>Send Message <Send size={18} /></>}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <div style={styles.faq}>
          <h2 style={styles.faqTitle}>Frequently Asked Questions</h2>
          {faqs.map((faq, index) => (
            <div key={index} style={styles.faqItem}>
              <h3 style={styles.faqQuestion}>{faq.question}</h3>
              <p style={styles.faqAnswer}>{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
