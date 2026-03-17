import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, Eye, MessageSquare, DollarSign, TrendingUp, 
  Plus, Trash2, Edit2, Check, X, ArrowUpRight, ArrowDownRight,
  RefreshCw, Save
} from 'lucide-react';

const styles = {
  container: { fontFamily: "'Inter', sans-serif", minHeight: '100vh', background: '#f8fafc' },
  header: { background: 'white', borderBottom: '1px solid #e5e7eb', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100 },
  logo: { display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: '800' },
  nav: { display: 'flex', gap: '0.5rem', alignItems: 'center' },
  navLink: { padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.9rem', fontWeight: '500', cursor: 'pointer', transition: 'all 0.2s', border: 'none', background: 'transparent' },
  navLinkActive: { background: '#eff6ff', color: '#2563eb' },
  logoutBtn: { background: '#fef2f2', color: '#dc2626', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.9rem', fontWeight: '500', border: 'none', cursor: 'pointer' },
  content: { padding: '2rem', maxWidth: '1400px', margin: '0 auto' },
  pageTitle: { fontSize: '1.75rem', fontWeight: '700', color: '#0f172a', marginBottom: '2rem' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' },
  statCard: { background: 'white', borderRadius: '12px', padding: '1.25rem', border: '1px solid #e5e7eb' },
  statValue: { fontSize: '1.75rem', fontWeight: '700', color: '#0f172a' },
  statLabel: { fontSize: '0.8rem', color: '#64748b', marginTop: '0.25rem' },
  section: { background: 'white', borderRadius: '16px', padding: '1.5rem', border: '1px solid #e5e7eb', marginBottom: '2rem' },
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  sectionTitle: { fontSize: '1.25rem', fontWeight: '600', color: '#0f172a' },
  btn: { display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.85rem', fontWeight: '500', border: 'none', cursor: 'pointer' },
  btnPrimary: { background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)', color: 'white' },
  btnDanger: { background: '#fee2e2', color: '#dc2626' },
  btnSuccess: { background: '#d1fae5', color: '#059669' },
  btnWarning: { background: '#fef3c7', color: '#d97706' },
  btnSmall: { padding: '0.35rem 0.75rem', fontSize: '0.75rem' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: '0.75rem', borderBottom: '2px solid #e5e7eb', fontSize: '0.75rem', fontWeight: '600', color: '#64748b', textTransform: 'uppercase' },
  td: { padding: '0.75rem', borderBottom: '1px solid #f1f5f9', fontSize: '0.85rem', color: '#374151' },
  badge: { display: 'inline-block', padding: '0.2rem 0.6rem', borderRadius: '20px', fontSize: '0.7rem', fontWeight: '600' },
  actions: { display: 'flex', gap: '0.5rem' },
  modal: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modalContent: { background: 'white', borderRadius: '16px', padding: '2rem', width: '100%', maxWidth: '500px', maxHeight: '90vh', overflow: 'auto' },
  modalTitle: { fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' },
  formGroup: { marginBottom: '1rem' },
  label: { display: 'block', fontSize: '0.85rem', fontWeight: '500', color: '#374151', marginBottom: '0.35rem' },
  input: { width: '100%', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '0.9rem', outline: 'none' },
  select: { width: '100%', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '0.9rem', background: 'white' },
  textarea: { width: '100%', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '0.9rem', minHeight: '80px', resize: 'vertical' },
  modalActions: { display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' },
  empty: { textAlign: 'center', padding: '3rem', color: '#9ca3af' },
};

function Dashboard({ onLogout }) {
  const [activePage, setActivePage] = useState('dashboard');
  const [contacts, setContacts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [analytics, setAnalytics] = useState({ total_leads: 0, new_leads: 0, accepted_leads: 0, rejected_leads: 0, total_revenue: 0, pending_payments: 0, overdue_payments: 0 });
  const [loading, setLoading] = useState(true);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [contactsRes, transactionsRes, analyticsRes] = await Promise.all([
        fetch(`${API_URL}/api/contacts`),
        fetch(`${API_URL}/api/transactions`),
        fetch(`${API_URL}/api/analytics`)
      ]);
      setContacts(await contactsRes.json());
      setTransactions(await transactionsRes.json());
      setAnalytics(await analyticsRes.json());
    } catch (err) {
      console.error('Error fetching data:', err);
    }
    setLoading(false);
  };

  const handleContactStatus = async (id, status) => {
    try {
      await fetch(`${API_URL}/api/contacts/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) });
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleDeleteContact = async (id) => {
    try {
      await fetch(`${API_URL}/api/contacts/${id}`, { method: 'DELETE' });
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleTransactionSave = async (data) => {
    try {
      if (editingTransaction) {
        await fetch(`${API_URL}/api/transactions/${editingTransaction.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      } else {
        await fetch(`${API_URL}/api/transactions`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      }
      setShowTransactionModal(false);
      setEditingTransaction(null);
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleDeleteTransaction = async (id) => {
    try {
      await fetch(`${API_URL}/api/transactions/${id}`, { method: 'DELETE' });
      fetchData();
    } catch (err) { console.error(err); }
  };

  const openEditTransaction = (t) => {
    setEditingTransaction(t);
    setShowTransactionModal(true);
  };

  const stats = [
    { label: 'Total Leads', value: analytics.total_leads, color: '#3b82f6' },
    { label: 'New Leads', value: analytics.new_leads, color: '#8b5cf6' },
    { label: 'Accepted', value: analytics.accepted_leads, color: '#10b981' },
    { label: 'Rejected', value: analytics.rejected_leads, color: '#ef4444' },
    { label: 'Revenue', value: `$${analytics.total_revenue?.toLocaleString() || 0}`, color: '#f59e0b' },
    { label: 'Pending', value: `$${analytics.pending_payments?.toLocaleString() || 0}`, color: '#d97706' },
  ];

  const renderDashboard = () => (
    <>
      <div style={styles.statsGrid}>
        {stats.map((stat, i) => (
          <motion.div key={i} style={styles.statCard} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <div style={{...styles.statValue, color: stat.color}}>{stat.value}</div>
            <div style={styles.statLabel}>{stat.label}</div>
          </motion.div>
        ))}
      </div>
      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <h3 style={styles.sectionTitle}>💰 Recent Transactions</h3>
          <button style={{...styles.btn, ...styles.btnPrimary}} onClick={() => { setEditingTransaction(null); setShowTransactionModal(true); }}><Plus size={16} /> Add Transaction</button>
        </div>
        <table style={styles.table}>
          <thead><tr><th style={styles.th}>Client</th><th style={styles.th}>Project</th><th style={styles.th}>Service</th><th style={styles.th}>Amount</th><th style={styles.th}>Status</th><th style={styles.th}>Actions</th></tr></thead>
          <tbody>
            {transactions.slice(0, 5).map(t => (
              <tr key={t.id}>
                <td style={styles.td}><strong>{t.client_name}</strong></td>
                <td style={styles.td}>{t.project_name}</td>
                <td style={styles.td}>{t.service_type}</td>
                <td style={styles.td}>${t.amount?.toLocaleString()}</td>
                <td style={styles.td}><span style={{...styles.badge, background: t.status === 'paid' ? '#d1fae5' : t.status === 'pending' ? '#fef3c7' : '#fee2e2', color: t.status === 'paid' ? '#059669' : t.status === 'pending' ? '#d97706' : '#dc2626'}}>{t.status}</span></td>
                <td style={styles.td}><div style={styles.actions}><button style={{...styles.btn, ...styles.btnSmall, ...styles.btnWarning}} onClick={() => openEditTransaction(t)}><Edit2 size={14} /></button><button style={{...styles.btn, ...styles.btnSmall, ...styles.btnDanger}} onClick={() => handleDeleteTransaction(t.id)}><Trash2 size={14} /></button></div></td>
              </tr>
            ))}
            {transactions.length === 0 && <tr><td colSpan={6} style={{...styles.td, ...styles.empty}}>No transactions yet</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderContacts = () => (
    <div style={styles.section}>
      <div style={styles.sectionHeader}>
        <h3 style={styles.sectionTitle}>📬 Contact Submissions</h3>
        <button style={{...styles.btn, ...styles.btnPrimary}} onClick={fetchData}><RefreshCw size={16} /> Refresh</button>
      </div>
      <table style={styles.table}>
        <thead><tr><th style={styles.th}>Name</th><th style={styles.th}>Email</th><th style={styles.th}>Company</th><th style={styles.th}>Service</th><th style={styles.th}>Message</th><th style={styles.th}>Status</th><th style={styles.th}>Date</th><th style={styles.th}>Actions</th></tr></thead>
        <tbody>
          {contacts.map(c => (
            <tr key={c.id}>
              <td style={styles.td}><strong>{c.name}</strong></td>
              <td style={styles.td}>{c.email}</td>
              <td style={styles.td}>{c.company || '-'}</td>
              <td style={styles.td}>{c.service_type}</td>
              <td style={{...styles.td, maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>{c.message}</td>
              <td style={styles.td}><span style={{...styles.badge, background: c.status === 'new' ? '#dbeafe' : c.status === 'contacted' ? '#e0e7ff' : c.status === 'accepted' ? '#d1fae5' : '#fee2e2', color: c.status === 'new' ? '#2563eb' : c.status === 'contacted' ? '#4f46e5' : c.status === 'accepted' ? '#059669' : '#dc2626'}}>{c.status}</span></td>
              <td style={styles.td}>{new Date(c.created_at).toLocaleDateString()}</td>
              <td style={styles.td}><div style={styles.actions}>
                {c.status === 'new' && <><button style={{...styles.btn, ...styles.btnSmall, ...styles.btnSuccess}} onClick={() => handleContactStatus(c.id, 'contacted')} title="Mark as Contacted"><Check size={14} /></button><button style={{...styles.btn, ...styles.btnSmall, ...styles.btnDanger}} onClick={() => handleContactStatus(c.id, 'rejected')} title="Reject"><X size={14} /></button></>}
                {c.status === 'contacted' && <button style={{...styles.btn, ...styles.btnSmall, ...styles.btnSuccess}} onClick={() => handleContactStatus(c.id, 'accepted')} title="Accept">Accept</button>}
                <button style={{...styles.btn, ...styles.btnSmall, ...styles.btnDanger}} onClick={() => handleDeleteContact(c.id)} title="Delete"><Trash2 size={14} /></button>
              </div></td>
            </tr>
          ))}
          {contacts.length === 0 && <tr><td colSpan={8} style={{...styles.td, ...styles.empty}}>No contacts yet</td></tr>}
        </tbody>
      </table>
    </div>
  );

  const renderTransactions = () => (
    <div style={styles.section}>
      <div style={styles.sectionHeader}>
        <h3 style={styles.sectionTitle}>💰 All Transactions</h3>
        <button style={{...styles.btn, ...styles.btnPrimary}} onClick={() => { setEditingTransaction(null); setShowTransactionModal(true); }}><Plus size={16} /> Add Transaction</button>
      </div>
      <table style={styles.table}>
        <thead><tr><th style={styles.th}>Client</th><th style={styles.th}>Project</th><th style={styles.th}>Description</th><th style={styles.th}>Service</th><th style={styles.th}>Amount</th><th style={styles.th}>Status</th><th style={styles.th}>Date</th><th style={styles.th}>Actions</th></tr></thead>
        <tbody>
          {transactions.map(t => (
            <tr key={t.id}>
              <td style={styles.td}><strong>{t.client_name}</strong></td>
              <td style={styles.td}>{t.project_name}</td>
              <td style={{...styles.td, maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis'}}>{t.project_description}</td>
              <td style={styles.td}>{t.service_type}</td>
              <td style={styles.td}><strong>${t.amount?.toLocaleString()}</strong></td>
              <td style={styles.td}><span style={{...styles.badge, background: t.status === 'paid' ? '#d1fae5' : t.status === 'pending' ? '#fef3c7' : '#fee2e2', color: t.status === 'paid' ? '#059669' : t.status === 'pending' ? '#d97706' : '#dc2626'}}>{t.status}</span></td>
              <td style={styles.td}>{new Date(t.created_at).toLocaleDateString()}</td>
              <td style={styles.td}><div style={styles.actions}><button style={{...styles.btn, ...styles.btnSmall, ...styles.btnWarning}} onClick={() => openEditTransaction(t)}><Edit2 size={14} /></button><button style={{...styles.btn, ...styles.btnSmall, ...styles.btnDanger}} onClick={() => handleDeleteTransaction(t.id)}><Trash2 size={14} /></button></div></td>
            </tr>
          ))}
          {transactions.length === 0 && <tr><td colSpan={8} style={{...styles.td, ...styles.empty}}>No transactions yet. Click "Add Transaction" to create one.</td></tr>}
        </tbody>
      </table>
    </div>
  );

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.logo}><img src="/Bobtis Logo.png" alt="bobtis" style={{ height: '90px', width: 'auto' }} /><span>Admin</span></div>
        <nav style={styles.nav}>
          {['dashboard', 'contacts', 'transactions'].map(p => (
            <button key={p} style={{...styles.navLink, ...(activePage === p ? styles.navLinkActive : {})}} onClick={() => setActivePage(p)}>{p.charAt(0).toUpperCase() + p.slice(1)}</button>
          ))}
          <button style={styles.logoutBtn} onClick={onLogout}>Logout</button>
        </nav>
      </header>
      <div style={styles.content}>
        {activePage === 'dashboard' && renderDashboard()}
        {activePage === 'contacts' && renderContacts()}
        {activePage === 'transactions' && renderTransactions()}
      </div>

      {showTransactionModal && (
        <TransactionModal 
          transaction={editingTransaction} 
          onSave={handleTransactionSave} 
          onClose={() => { setShowTransactionModal(false); setEditingTransaction(null); }} 
        />
      )}
    </div>
  );
}

function TransactionModal({ transaction, onSave, onClose }) {
  const [form, setForm] = useState(transaction || { client_name: '', project_name: '', project_description: '', service_type: '', amount: '', status: 'pending' });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, amount: parseFloat(form.amount) || 0 });
  };

  return (
    <div style={styles.modal} onClick={onClose}>
      <motion.div style={styles.modalContent} onClick={e => e.stopPropagation()} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
        <h3 style={styles.modalTitle}>{transaction ? 'Edit Transaction' : 'Add New Transaction'}</h3>
        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Client Name *</label>
            <input style={styles.input} value={form.client_name} onChange={e => setForm({...form, client_name: e.target.value})} required placeholder="Acme Corporation" />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Project Name *</label>
            <input style={styles.input} value={form.project_name} onChange={e => setForm({...form, project_name: e.target.value})} required placeholder="E-commerce Website" />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Project Description</label>
            <textarea style={styles.textarea} value={form.project_description} onChange={e => setForm({...form, project_description: e.target.value})} placeholder="Describe what was needed for this project..." />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Service Type *</label>
            <select style={styles.select} value={form.service_type} onChange={e => setForm({...form, service_type: e.target.value})} required>
              <option value="">Select service</option>
              <option value="Web Development">Web Development</option>
              <option value="Mobile Applications">Mobile Applications</option>
              <option value="E-commerce Solutions">E-commerce Solutions</option>
              <option value="Restaurant Software">Restaurant Software</option>
              <option value="Retail Software">Retail Software</option>
              <option value="Telecom Solutions">Telecom Solutions</option>
              <option value="Cloud Solutions">Cloud Solutions</option>
              <option value="UI/UX Design">UI/UX Design</option>
            </select>
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Amount ($) *</label>
            <input type="number" step="0.01" style={styles.input} value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} required placeholder="5000" />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Status</label>
            <select style={styles.select} value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
          <div style={styles.modalActions}>
            <button type="button" style={{...styles.btn, background: '#e5e7eb'}} onClick={onClose}>Cancel</button>
            <button type="submit" style={{...styles.btn, ...styles.btnPrimary}}><Save size={16} /> Save</button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default Dashboard;
