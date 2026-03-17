import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code, Smartphone, ShoppingCart, Utensils, Store, 
  Antenna, Cloud, Palette, Menu, X, Send,
  CheckCircle, ArrowRight, Mail, Phone, MapPin,
  Zap, Shield, Users, Clock
} from 'lucide-react';

import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import CookiePolicy from './pages/CookiePolicy';
import AboutUs from './pages/AboutUs';
import ContactPage from './pages/ContactPage';
import Login from './pages/Login';
import Dashboard from './pages/admin/Dashboard';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const styles = {
  container: { fontFamily: "'Inter', sans-serif", color: '#1f2937', lineHeight: 1.6, overflowX: 'hidden' },
  header: { position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #e5e7eb' },
  nav: { maxWidth: '1200px', margin: '0 auto', padding: '0.75rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  logo: { height: '100px', width: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  logoText: { fontSize: '1.75rem', fontWeight: '800', background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  footerLogo: { height: '50px', width: 'auto', marginBottom: '1rem' },
  navLinks: { display: 'flex', gap: '2rem', alignItems: 'center' },
  navLink: { color: '#4b5563', textDecoration: 'none', fontWeight: '500', fontSize: '0.95rem', transition: 'color 0.2s', cursor: 'pointer' },
  cta: { background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '8px', fontWeight: '600', fontSize: '0.95rem', border: 'none', cursor: 'pointer' },
  hero: { minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '8rem 2rem 4rem', background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #f1f5f9 100%)' },
  heroContent: { maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' },
  heroText: { maxWidth: '600px' },
  heroTitle: { fontSize: '3.5rem', fontWeight: '800', lineHeight: 1.1, marginBottom: '1.5rem', color: '#0f172a' },
  heroTitleAccent: { background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  heroSubtitle: { fontSize: '1.25rem', color: '#64748b', marginBottom: '2rem', lineHeight: 1.7 },
  heroButtons: { display: 'flex', gap: '1rem', flexWrap: 'wrap' },
  heroBtnPrimary: { background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)', color: 'white', padding: '1rem 2rem', borderRadius: '10px', fontWeight: '600', fontSize: '1rem', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' },
  heroBtnSecondary: { background: 'white', color: '#1f2937', padding: '1rem 2rem', borderRadius: '10px', fontWeight: '600', fontSize: '1rem', border: '2px solid #e5e7eb', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' },
  section: { padding: '6rem 2rem', maxWidth: '1200px', margin: '0 auto' },
  sectionHeader: { textAlign: 'center', marginBottom: '4rem' },
  sectionTitle: { fontSize: '2.5rem', fontWeight: '700', color: '#0f172a', marginBottom: '1rem' },
  sectionSubtitle: { fontSize: '1.125rem', color: '#64748b', maxWidth: '600px', margin: '0 auto' },
  services: { background: '#f8fafc' },
  servicesGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' },
  serviceCard: { background: 'white', borderRadius: '16px', padding: '2rem', border: '1px solid #e5e7eb', transition: 'all 0.3s ease' },
  serviceIcon: { width: '56px', height: '56px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' },
  serviceTitle: { fontSize: '1.25rem', fontWeight: '600', color: '#0f172a', marginBottom: '0.75rem' },
  serviceDesc: { color: '#64748b', fontSize: '0.95rem' },
  stats: { background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)', padding: '4rem 2rem' },
  statsGrid: { maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', textAlign: 'center' },
  statItem: { color: 'white' },
  statNumber: { fontSize: '3rem', fontWeight: '800', marginBottom: '0.5rem' },
  statLabel: { fontSize: '1rem', opacity: 0.9 },
  about: { background: 'white' },
  aboutGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' },
  aboutList: { listStyle: 'none', padding: 0 },
  aboutListItem: { display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', color: '#4b5563' },
  contact: { background: '#f8fafc' },
  contactGrid: { display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '4rem' },
  contactInfo: { padding: '2rem' },
  contactInfoTitle: { fontSize: '1.75rem', fontWeight: '700', color: '#0f172a', marginBottom: '1.5rem' },
  contactInfoItem: { display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', color: '#4b5563' },
  contactForm: { background: 'white', borderRadius: '20px', padding: '2.5rem', boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)' },
  formGroup: { marginBottom: '1.5rem' },
  formLabel: { display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' },
  formInput: { width: '100%', padding: '0.875rem 1rem', borderRadius: '10px', border: '2px solid #e5e7eb', fontSize: '1rem', outline: 'none' },
  formSelect: { width: '100%', padding: '0.875rem 1rem', borderRadius: '10px', border: '2px solid #e5e7eb', fontSize: '1rem', background: 'white', cursor: 'pointer', outline: 'none' },
  formTextarea: { width: '100%', padding: '0.875rem 1rem', borderRadius: '10px', border: '2px solid #e5e7eb', fontSize: '1rem', minHeight: '150px', resize: 'vertical', outline: 'none', fontFamily: 'inherit' },
  submitBtn: { width: '100%', background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)', color: 'white', padding: '1rem 2rem', borderRadius: '10px', fontWeight: '600', fontSize: '1rem', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' },
  footer: { background: '#0f172a', color: 'white', padding: '3rem 2rem 1.5rem' },
  footerContent: { maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem' },
  footerBrand: { maxWidth: '300px' },
  footerLogo: { fontSize: '1.75rem', fontWeight: '800', background: 'linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '1rem' },
  footerDesc: { color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.7 },
  footerTitle: { fontSize: '1rem', fontWeight: '600', marginBottom: '1.5rem', color: 'white' },
  footerLinks: { listStyle: 'none', padding: 0, margin: 0 },
  footerLink: { color: '#94a3b8', textDecoration: 'none', fontSize: '0.9rem', marginBottom: '0.75rem', display: 'block' },
  footerBottom: { maxWidth: '1200px', margin: '3rem auto 0', paddingTop: '2rem', borderTop: '1px solid #1e293b', textAlign: 'center', color: '#64748b', fontSize: '0.875rem' },
  successMessage: { background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '10px', padding: '1.5rem', textAlign: 'center', marginBottom: '1.5rem' },
  successTitle: { color: '#047857', fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' },
  successText: { color: '#065f46', fontSize: '0.95rem' },
  mobileMenuBtn: { display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem' },
};

const serviceIcons = {
  'code': <Code size={28} />, 'smartphone': <Smartphone size={28} />,
  'shopping-cart': <ShoppingCart size={28} />, 'utensils': <Utensils size={28} />,
  'store': <Store size={28} />, 'antenna': <Antenna size={28} />,
  'cloud': <Cloud size={28} />, 'palette': <Palette size={28} />,
};

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <header style={{...styles.header, ...(scrolled ? { boxShadow: '0 4px 20px rgba(0,0,0,0.08)' } : {})}}>
      <nav style={styles.nav}>
        <div style={styles.logo}><Link to="/"><img src="/Bobtis Logo.png" alt="bobtis" style={{ height: '100px', width: 'auto' }} /></Link></div>
        <div style={styles.navLinks}>
          <a href="/" style={{...styles.navLink, color: '#4b5563'}}>Home</a>
          <a href="/#services" style={{...styles.navLink, color: '#4b5563'}}>Services</a>
          <a href="/about" style={{...styles.navLink, color: '#4b5563'}}>About</a>
          <a href="/#contact" style={{...styles.navLink, color: '#4b5563'}}>Contact</a>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button style={styles.cta} onClick={() => window.location.href = '/login'}>Login</button>
          <button style={{...styles.cta, background: '#f1f5f9', color: '#1f2937'}} onClick={() => window.location.href = '/contact-page'}>Get Started</button>
        </div>
        <button style={styles.mobileMenuBtn} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" style={styles.hero}>
      <div style={styles.heroContent}>
        <motion.div style={styles.heroText} initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <h1 style={styles.heroTitle}>Building <span style={styles.heroTitleAccent}>Digital Excellence</span><br />for Modern Businesses</h1>
          <p style={styles.heroSubtitle}>We transform your business ideas into powerful software solutions. From web applications to mobile apps, we deliver cutting-edge technology that drives growth and efficiency.</p>
          <div style={styles.heroButtons}>
            <button style={styles.heroBtnPrimary} onClick={() => window.location.href = '/contact-page'}>Start Your Project <ArrowRight size={20} /></button>
            <button style={styles.heroBtnSecondary} onClick={() => window.location.href = '/#services'}>Our Services</button>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
          <div style={{ background: 'white', borderRadius: '20px', padding: '2rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)', transform: 'rotate(-3deg)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {[{icon: <Code size={32} color="#2563eb" />, label: 'Web Apps'}, {icon: <Smartphone size={32} color="#7c3aed" />, label: 'Mobile'}, {icon: <Cloud size={32} color="#0891b2" />, label: 'Cloud'}, {icon: <Shield size={32} color="#059669" />, label: 'Secure'}].map((item, i) => (
                <div key={i} style={{ padding: '1.5rem', background: '#f1f5f9', borderRadius: '12px', textAlign: 'center' }}>
                  {item.icon}
                  <div style={{ fontWeight: '600', marginTop: '0.5rem', color: '#1e293b' }}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Services({ services }) {
  return (
    <section id="services" style={styles.services}>
      <div style={styles.section}>
        <motion.div style={styles.sectionHeader} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 style={styles.sectionTitle}>Our Services</h2>
          <p style={styles.sectionSubtitle}>Comprehensive software solutions tailored to elevate your business and streamline your operations.</p>
        </motion.div>
        <div style={styles.servicesGrid}>
          {services.map((service, index) => (
            <motion.div key={service.id} style={styles.serviceCard} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} whileHover={{ transform: 'translateY(-5px)' }}>
              <div style={{...styles.serviceIcon, background: `linear-gradient(135deg, ${index % 2 === 0 ? '#2563eb' : '#7c3aed'}20 0%, ${index % 2 === 0 ? '#7c3aed' : '#2563eb'}20 100%)`, color: index % 2 === 0 ? '#2563eb' : '#7c3aed'}}>
                {serviceIcons[service.icon] || <Code size={28} />}
              </div>
              <h3 style={styles.serviceTitle}>{service.name}</h3>
              <p style={styles.serviceDesc}>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [{ number: '150+', label: 'Projects Completed' }, { number: '50+', label: 'Happy Clients' }, { number: '5+', label: 'Years Experience' }, { number: '24/7', label: 'Support Available' }];
  return (
    <section style={styles.stats}>
      <div style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <motion.div key={index} style={styles.statItem} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
            <div style={styles.statNumber}>{stat.number}</div>
            <div style={styles.statLabel}>{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function About() {
  const benefits = [
    { icon: <Zap size={20} />, text: 'Fast development cycles with modern tech' },
    { icon: <Shield size={20} />, text: 'Enterprise-grade security practices' },
    { icon: <Users size={20} />, text: 'Dedicated team of experts' },
    { icon: <Clock size={20} />, text: 'On-time delivery guarantee' },
  ];
  return (
    <section id="about" style={styles.about}>
      <div style={styles.section}>
        <div style={styles.aboutGrid}>
          <motion.div style={{ background: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)', borderRadius: '20px', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8rem' }} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>💻</motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 style={{...styles.sectionTitle, textAlign: 'left'}}>Why Choose bobtis?</h2>
            <p style={{ color: '#64748b', marginBottom: '2rem', fontSize: '1.1rem', lineHeight: 1.8 }}>We're not just a software company – we're your technology partner. Our team combines expertise with creativity to deliver solutions that exceed expectations.</p>
            <ul style={styles.aboutList}>
              {benefits.map((benefit, index) => (
                <motion.li key={index} style={styles.aboutListItem} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #2563eb20 0%, #7c3aed20 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563eb' }}>{benefit.icon}</div>
                  {benefit.text}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', serviceType: '', message: '' });
  const [selectedCountry, setSelectedCountry] = useState('+961');
  const [countrySearch, setCountrySearch] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const countries = [
    { code: '+1', name: 'Bahamas' },
    { code: '+1', name: 'Barbados' },
    { code: '+1', name: 'Canada' },
    { code: '+1', name: 'Jamaica' },
    { code: '+1', name: 'Puerto Rico' },
    { code: '+1', name: 'United States' },
    { code: '+20', name: 'Egypt' },
    { code: '+27', name: 'South Africa' },
    { code: '+30', name: 'Greece' },
    { code: '+31', name: 'Netherlands' },
    { code: '+32', name: 'Belgium' },
    { code: '+33', name: 'Belgium' },
    { code: '+33', name: 'France' },
    { code: '+33', name: 'Switzerland' },
    { code: '+34', name: 'Spain' },
    { code: '+36', name: 'Hungary' },
    { code: '+39', name: 'Italy' },
    { code: '+40', name: 'Romania' },
    { code: '+41', name: 'Switzerland' },
    { code: '+43', name: 'Austria' },
    { code: '+44', name: 'Ireland' },
    { code: '+44', name: 'United Kingdom' },
    { code: '+45', name: 'Denmark' },
    { code: '+46', name: 'Sweden' },
    { code: '+47', name: 'Norway' },
    { code: '+49', name: 'Austria' },
    { code: '+49', name: 'Germany' },
    { code: '+51', name: 'Peru' },
    { code: '+52', name: 'Mexico' },
    { code: '+53', name: 'Cuba' },
    { code: '+54', name: 'Argentina' },
    { code: '+55', name: 'Brazil' },
    { code: '+56', name: 'Chile' },
    { code: '+57', name: 'Colombia' },
    { code: '+58', name: 'Venezuela' },
    { code: '+60', name: 'Malaysia' },
    { code: '+61', name: 'Australia' },
    { code: '+62', name: 'Indonesia' },
    { code: '+63', name: 'Philippines' },
    { code: '+64', name: 'New Zealand' },
    { code: '+65', name: 'Singapore' },
    { code: '+66', name: 'Thailand' },
    { code: '+7', name: 'Kazakhstan' },
    { code: '+7', name: 'Russia' },
    { code: '+81', name: 'Japan' },
    { code: '+82', name: 'South Korea' },
    { code: '+84', name: 'Vietnam' },
    { code: '+86', name: 'China' },
    { code: '+90', name: 'Cyprus' },
    { code: '+90', name: 'Turkey' },
    { code: '+91', name: 'India' },
    { code: '+92', name: 'Pakistan' },
    { code: '+93', name: 'Afghanistan' },
    { code: '+94', name: 'Sri Lanka' },
    { code: '+95', name: 'Myanmar' },
    { code: '+960', name: 'Maldives' },
    { code: '+961', name: 'Lebanon' },
    { code: '+962', name: 'Jordan' },
    { code: '+963', name: 'Syria' },
    { code: '+964', name: 'Iraq' },
    { code: '+965', name: 'Kuwait' },
    { code: '+966', name: 'Saudi Arabia' },
    { code: '+968', name: 'Oman' },
    { code: '+971', name: 'United Arab Emirates' },
    { code: '+973', name: 'Bahrain' },
    { code: '+974', name: 'Qatar' },
    { code: '+975', name: 'Bhutan' },
    { code: '+976', name: 'Mongolia' },
    { code: '+977', name: 'Nepal' },
    { code: '+992', name: 'Tajikistan' },
    { code: '+993', name: 'Turkmenistan' },
    { code: '+994', name: 'Azerbaijan' },
    { code: '+995', name: 'Georgia' },
    { code: '+996', name: 'Kyrgyzstan' },
    { code: '+998', name: 'Uzbekistan' },
    { code: '+212', name: 'Morocco' },
    { code: '+213', name: 'Algeria' },
    { code: '+216', name: 'Tunisia' },
    { code: '+218', name: 'Libya' },
    { code: '+220', name: 'Gambia' },
    { code: '+221', name: 'Senegal' },
    { code: '+222', name: 'Mauritania' },
    { code: '+223', name: 'Mali' },
    { code: '+224', name: 'Guinea' },
    { code: '+225', name: 'Ivory Coast' },
    { code: '+226', name: 'Burkina Faso' },
    { code: '+227', name: 'Niger' },
    { code: '+228', name: 'Togo' },
    { code: '+229', name: 'Benin' },
    { code: '+230', name: 'Mauritius' },
    { code: '+231', name: 'Liberia' },
    { code: '+232', name: 'Sierra Leone' },
    { code: '+233', name: 'Ghana' },
    { code: '+234', name: 'Nigeria' },
    { code: '+235', name: 'Chad' },
    { code: '+236', name: 'Central African Republic' },
    { code: '+237', name: 'Cameroon' },
    { code: '+238', name: 'Cape Verde' },
    { code: '+239', name: 'Sao Tome and Principe' },
    { code: '+240', name: 'Equatorial Guinea' },
    { code: '+241', name: 'Gabon' },
    { code: '+242', name: 'Republic of the Congo' },
    { code: '+243', name: 'Democratic Republic of the Congo' },
    { code: '+244', name: 'Angola' },
    { code: '+245', name: 'Guinea-Bissau' },
    { code: '+248', name: 'Seychelles' },
    { code: '+249', name: 'Sudan' },
    { code: '+250', name: 'Rwanda' },
    { code: '+251', name: 'Ethiopia' },
    { code: '+252', name: 'Somalia' },
    { code: '+253', name: 'Djibouti' },
    { code: '+254', name: 'Kenya' },
    { code: '+255', name: 'Tanzania' },
    { code: '+256', name: 'Uganda' },
    { code: '+257', name: 'Burundi' },
    { code: '+258', name: 'Mozambique' },
    { code: '+260', name: 'Zambia' },
    { code: '+261', name: 'Madagascar' },
    { code: '+263', name: 'Zimbabwe' },
    { code: '+264', name: 'Namibia' },
    { code: '+265', name: 'Malawi' },
    { code: '+266', name: 'Lesotho' },
    { code: '+267', name: 'Botswana' },
    { code: '+268', name: 'Eswatini' },
    { code: '+269', name: 'Comoros' },
    { code: '+290', name: 'Saint Helena' },
    { code: '+291', name: 'Eritrea' },
    { code: '+297', name: 'Aruba' },
    { code: '+298', name: 'Faroe Islands' },
    { code: '+299', name: 'Greenland' },
    { code: '+350', name: 'Gibraltar' },
    { code: '+351', name: 'Portugal' },
    { code: '+352', name: 'Luxembourg' },
    { code: '+353', name: 'Ireland' },
    { code: '+354', name: 'Iceland' },
    { code: '+355', name: 'Albania' },
    { code: '+356', name: 'Malta' },
    { code: '+357', name: 'Cyprus' },
    { code: '+358', name: 'Finland' },
    { code: '+359', name: 'Bulgaria' },
    { code: '+370', name: 'Lithuania' },
    { code: '+371', name: 'Latvia' },
    { code: '+372', name: 'Estonia' },
    { code: '+373', name: 'Moldova' },
    { code: '+374', name: 'Armenia' },
    { code: '+375', name: 'Belarus' },
    { code: '+376', name: 'Andorra' },
    { code: '+377', name: 'Monaco' },
    { code: '+378', name: 'San Marino' },
    { code: '+379', name: 'Vatican City' },
    { code: '+380', name: 'Ukraine' },
    { code: '+381', name: 'Serbia' },
    { code: '+382', name: 'Montenegro' },
    { code: '+383', name: 'Kosovo' },
    { code: '+385', name: 'Croatia' },
    { code: '+386', name: 'Slovenia' },
    { code: '+387', name: 'Bosnia and Herzegovina' },
    { code: '+389', name: 'North Macedonia' },
    { code: '+420', name: 'Czech Republic' },
    { code: '+421', name: 'Slovakia' },
    { code: '+423', name: 'Liechtenstein' },
    { code: '+500', name: 'Falkland Islands' },
    { code: '+501', name: 'Belize' },
    { code: '+502', name: 'Guatemala' },
    { code: '+503', name: 'El Salvador' },
    { code: '+504', name: 'Honduras' },
    { code: '+505', name: 'Nicaragua' },
    { code: '+506', name: 'Costa Rica' },
    { code: '+507', name: 'Panama' },
    { code: '+509', name: 'Haiti' },
    { code: '+670', name: 'Timor-Leste' },
    { code: '+673', name: 'Brunei' },
    { code: '+674', name: 'Nauru' },
    { code: '+675', name: 'Papua New Guinea' },
    { code: '+676', name: 'Tonga' },
    { code: '+677', name: 'Solomon Islands' },
    { code: '+678', name: 'Vanuatu' },
    { code: '+679', name: 'Fiji' },
    { code: '+680', name: 'Palau' },
    { code: '+685', name: 'Samoa' },
    { code: '+686', name: 'Kiribati' },
    { code: '+687', name: 'New Caledonia' },
    { code: '+688', name: 'Tuvalu' },
    { code: '+689', name: 'French Polynesia' },
    { code: '+691', name: 'Micronesia' },
    { code: '+692', name: 'Marshall Islands' },
    { code: '+855', name: 'Cambodia' },
    { code: '+856', name: 'Laos' },
    { code: '+880', name: 'Bangladesh' },
  ].sort((a, b) => a.name.localeCompare(b.name));

  const filteredCountries = countries.filter(country => 
    country.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
    country.code.includes(countrySearch)
  );
  
  // Always include the currently selected country in the list
  const displayCountries = filteredCountries.some(c => c.code === selectedCountry) 
    ? filteredCountries 
    : [...filteredCountries, countries.find(c => c.code === selectedCountry)].filter(Boolean);

  const handleCountryChange = (e) => {
    const countryCode = e.target.value;
    setSelectedCountry(countryCode);
    const currentPhone = formData.phone.replace(/^\+\d{1,3}/, '').trim();
    setFormData({ ...formData, phone: countryCode + ' ' + currentPhone });
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/contacts`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) });
      if (response.ok) { setSubmitted(true); setFormData({ name: '', email: '', phone: '', company: '', serviceType: '', message: '' }); }
    } catch (err) { console.error(err); }
    setLoading(false);
  };
  const serviceOptions = ['Web Development', 'Mobile Applications', 'E-commerce Solutions', 'Restaurant Software', 'Retail Software', 'Telecom Solutions', 'Cloud Solutions', 'UI/UX Design', 'Other'];
  return (
    <section id="contact" style={styles.contact}>
      <div style={styles.section}>
        <motion.div style={styles.sectionHeader} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 style={styles.sectionTitle}>Let's Start Your Project</h2>
          <p style={styles.sectionSubtitle}>Ready to transform your business? Get in touch and let's discuss how we can help you achieve your goals.</p>
        </motion.div>
        <div style={styles.contactGrid}>
          <motion.div style={styles.contactInfo} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h3 style={styles.contactInfoTitle}>Get In Touch</h3>
            {[{ icon: <Mail size={20} color="#2563eb" />, text: 'contact@bobtis.com' }, { icon: <Phone size={20} color="#2563eb" />, text: '+96176827572' }, { icon: <MapPin size={20} color="#2563eb" />, text: 'Lebanon, Dohat Aramoun' }].map((item, i) => (
              <div key={i} style={styles.contactInfoItem}>{item.icon}<span>{item.text}</span></div>
            ))}
            <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f1f5f9', borderRadius: '12px' }}>
              <h4 style={{ fontWeight: '600', marginBottom: '0.75rem', color: '#1e293b' }}>Business Hours</h4>
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Monday - Friday: 9:00 AM - 6:00 PM<br />Saturday: 10:00 AM - 2:00 PM<br />Sunday: Closed</p>
            </div>
          </motion.div>
          <motion.div style={styles.contactForm} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            {submitted ? (
              <div style={styles.successMessage}>
                <div style={styles.successTitle}><CheckCircle size={24} /> Message Sent!</div>
                <p style={styles.successText}>Thank you for reaching out! We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={styles.formGroup}><label style={styles.formLabel}>Name *</label><input type="text" name="name" value={formData.name} onChange={handleChange} style={styles.formInput} required placeholder="John Doe" /></div>
                  <div style={styles.formGroup}><label style={styles.formLabel}>Email *</label><input type="email" name="email" value={formData.email} onChange={handleChange} style={styles.formInput} required placeholder="john@company.com" /></div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Country Code</label>
                    <div style={{ position: 'relative' }}>
                      <input 
                        type="text" 
                        value={countrySearch} 
                        onChange={(e) => setCountrySearch(e.target.value)} 
                        style={{...styles.formInput, paddingRight: '2.5rem'}} 
                        placeholder="Search country or code..."
                      />
                      {countrySearch && (
                        <button 
                          type="button"
                          onClick={() => setCountrySearch('')}
                          style={{
                            position: 'absolute',
                            right: '10px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: '#9ca3af',
                            fontSize: '1.25rem',
                            lineHeight: 1,
                          }}
                        >
                          ×
                        </button>
                      )}
                    </div>
                    <select 
                      value={selectedCountry} 
                      onChange={handleCountryChange} 
                      style={{...styles.formSelect, marginTop: '0.5rem', maxHeight: '200px'}}
                      size="5"
                    >
                      {displayCountries.map((country) => (
                        <option key={`${country.code}-${country.name}`} value={country.code}>{country.code} - {country.name}</option>
                      ))}
                    </select>
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Phone</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} style={styles.formInput} placeholder="+961 XX XXX XXX" />
                  </div>
                </div>
                <div style={styles.formGroup}><label style={styles.formLabel}>Company</label><input type="text" name="company" value={formData.company} onChange={handleChange} style={styles.formInput} placeholder="Your Company" /></div>
                <div style={styles.formGroup}><label style={styles.formLabel}>Service Interested In *</label><select name="serviceType" value={formData.serviceType} onChange={handleChange} style={styles.formSelect} required><option value="">Select a service</option>{serviceOptions.map(o => <option key={o} value={o}>{o}</option>)}</select></div>
                <div style={styles.formGroup}><label style={styles.formLabel}>Message *</label><textarea name="message" value={formData.message} onChange={handleChange} style={styles.formTextarea} required placeholder="Tell us about your project..." /></div>
                <button type="submit" style={{...styles.submitBtn, opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer'}} disabled={loading}>{loading ? 'Sending...' : <>Send Message <Send size={18} /></>}</button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.footerContent}>
        <div style={styles.footerBrand}><img src="/Bobtis Logo.png" alt="bobtis" style={{ height: '90px', width: 'auto', marginBottom: '1rem' }} /><p style={styles.footerDesc}>Your trusted partner for custom software solutions.</p></div>
        <div><h4 style={styles.footerTitle}>Services</h4><ul style={styles.footerLinks}><li><a style={styles.footerLink}>Web Development</a></li><li><a style={styles.footerLink}>Mobile Apps</a></li><li><a style={styles.footerLink}>E-commerce</a></li><li><a style={styles.footerLink}>Cloud Solutions</a></li></ul></div>
        <div><h4 style={styles.footerTitle}>Company</h4><ul style={styles.footerLinks}><li><Link to="/about" style={styles.footerLink}>About Us</Link></li><li><Link to="/contact-page" style={styles.footerLink}>Contact</Link></li></ul></div>
        <div><h4 style={styles.footerTitle}>Legal</h4><ul style={styles.footerLinks}><li><Link to="/privacy" style={styles.footerLink}>Privacy Policy</Link></li><li><Link to="/terms" style={styles.footerLink}>Terms of Service</Link></li><li><Link to="/cookies" style={styles.footerLink}>Cookie Policy</Link></li></ul></div>
      </div>
      <div style={styles.footerBottom}>© {new Date().getFullYear()} bobtis. All rights reserved.</div>
    </footer>
  );
}

function App() {
  const [services, setServices] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/api/services`).then(res => res.json()).then(data => setServices(data)).catch(() => setServices([
      { id: 'web-development', name: 'Web Development', description: 'Custom websites and web applications built with modern technologies', icon: 'code' },
      { id: 'mobile-apps', name: 'Mobile Applications', description: 'Native and cross-platform mobile apps for iOS and Android', icon: 'smartphone' },
      { id: 'ecommerce', name: 'E-commerce Solutions', description: 'Online stores with secure payment processing', icon: 'shopping-cart' },
      { id: 'restaurant-software', name: 'Restaurant Software', description: 'POS systems, table management, kitchen displays', icon: 'utensils' },
      { id: 'retail-software', name: 'Retail Software', description: 'Point of sale, inventory management', icon: 'store' },
      { id: 'telecom-software', name: 'Telecom Solutions', description: 'Billing systems, customer management', icon: 'antenna' },
      { id: 'cloud-solutions', name: 'Cloud Solutions', description: 'Cloud deployment, migration, infrastructure', icon: 'cloud' },
      { id: 'ui-ux-design', name: 'UI/UX Design', description: 'User-centered design for web and mobile', icon: 'palette' },
    ]));
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<div style={styles.container}><Header /><Hero /><Services services={services} /><Stats /><About /><Contact /><Footer /></div>} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact-page" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/cookies" element={<CookiePolicy />} />
        <Route path="/login" element={isLoggedIn ? <Dashboard onLogout={() => setIsLoggedIn(false)} /> : <Login onLogin={() => setIsLoggedIn(true)} />} />
        <Route path="/admin" element={isLoggedIn ? <Dashboard onLogout={() => setIsLoggedIn(false)} /> : <Login onLogin={() => setIsLoggedIn(true)} />} />
      </Routes>
    </Router>
  );
}

export default App;
