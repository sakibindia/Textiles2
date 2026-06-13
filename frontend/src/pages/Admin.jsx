import React, { useState, useEffect } from 'react';
import { LogIn, Plus, Edit, Trash2, CheckCircle2, MessageSquare, Image, Mail, Phone, Calendar, User, FileText, Check } from 'lucide-react';
import { API_URL, UPLOADS_URL } from '../constants';

export default function Admin() {
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  
  // Dashboard Tabs
  const [activeTab, setActiveTab] = useState('inquiries'); // 'inquiries' or 'textures'
  
  // Data lists
  const [inquiries, setInquiries] = useState([]);
  const [textures, setTextures] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  // Texture Forms
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTexture, setEditingTexture] = useState(null);
  
  const [textureForm, setTextureForm] = useState({
    title: '',
    description: '',
    category: 'Marble',
    image: null
  });

  // Verify and fetch dashboard content
  useEffect(() => {
    if (token) {
      fetchDashboardData();
    }
  }, [token]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Fetch Inquiries
      const inqRes = await fetch(`${API_URL}/inquiries`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (inqRes.status === 401) throw new Error('Unauthorized');
      const inqData = await inqRes.json();
      setInquiries(inqData);

      // Fetch Textures
      const texRes = await fetch(`${API_URL}/textures`);
      const texData = await texRes.json();
      setTextures(texData);
    } catch (err) {
      console.error(err);
      if (err.message === 'Unauthorized') {
        handleLogout();
      }
      setMessage({ text: 'Session expired or authentication failed. Please login again.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData)
      });
      const data = await res.json();
      
      if (res.ok) {
        localStorage.setItem('adminToken', data.token);
        setToken(data.token);
        setLoginData({ username: '', password: '' });
        setMessage({ text: 'Login successful!', type: 'success' });
      } else {
        setLoginError(data.message || 'Login failed');
      }
    } catch (err) {
      console.error(err);
      setLoginError('Could not connect to backend server');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setToken('');
    setInquiries([]);
    setTextures([]);
    setEditingTexture(null);
    setShowAddForm(false);
  };

  // Inquiry actions
  const handleUpdateInquiryStatus = async (id, status) => {
    try {
      const res = await fetch(`${API_URL}/inquiries/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setInquiries(inquiries.map(inq => inq._id === id ? { ...inq, status } : inq));
        showToast('Inquiry status updated', 'success');
      } else {
        throw new Error('Failed to update');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteInquiry = async (id) => {
    if (!window.confirm('Are you sure you want to delete this customer inquiry?')) return;
    try {
      const res = await fetch(`${API_URL}/inquiries/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setInquiries(inquiries.filter(inq => inq._id !== id));
        showToast('Inquiry deleted successfully', 'success');
      } else {
        throw new Error('Failed to delete');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  // Texture CRUD
  const handleTextureFormChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setTextureForm({ ...textureForm, image: files[0] });
    } else {
      setTextureForm({ ...textureForm, [name]: value });
    }
  };

  const handleAddTextureSubmit = async (e) => {
    e.preventDefault();
    if (!textureForm.title || !textureForm.category || !textureForm.image) {
      alert('Please fill out all fields and choose an image.');
      return;
    }

    const formData = new FormData();
    formData.append('title', textureForm.title);
    formData.append('description', textureForm.description);
    formData.append('category', textureForm.category);
    formData.append('image', textureForm.image);

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/textures`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      const data = await res.json();
      
      if (res.ok) {
        setTextures([data, ...textures]);
        setShowAddForm(false);
        setTextureForm({ title: '', description: '', category: 'Marble', image: null });
        showToast('Texture design added successfully!', 'success');
      } else {
        throw new Error(data.message || 'Failed to add texture');
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEditTextureClick = (texture) => {
    setEditingTexture(texture);
    setTextureForm({
      title: texture.title,
      description: texture.description || '',
      category: texture.category,
      image: null // Start with empty so we only replace if uploaded
    });
    setShowAddForm(false);
  };

  const handleEditTextureSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', textureForm.title);
    formData.append('description', textureForm.description);
    formData.append('category', textureForm.category);
    if (textureForm.image) {
      formData.append('image', textureForm.image);
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/textures/${editingTexture._id}`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      const data = await res.json();
      
      if (res.ok) {
        setTextures(textures.map(t => t._id === editingTexture._id ? data : t));
        setEditingTexture(null);
        setTextureForm({ title: '', description: '', category: 'Marble', image: null });
        showToast('Texture updated successfully!', 'success');
      } else {
        throw new Error(data.message || 'Failed to edit texture');
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTexture = async (id) => {
    if (!window.confirm('Are you sure you want to delete this texture? This will permanently remove its image from the server.')) return;
    try {
      const res = await fetch(`${API_URL}/textures/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setTextures(textures.filter(t => t._id !== id));
        showToast('Texture deleted successfully', 'success');
      } else {
        throw new Error('Failed to delete');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const showToast = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 4000);
  };

  // Helper for image url
  const getImagePath = (path) => {
    if (path.startsWith('/uploads/')) {
      return `${UPLOADS_URL}/${path.split('/').pop()}`;
    }
    return path;
  };

  // ---------------- LOGIN SCREEN ----------------
  if (!token) {
    return (
      <div className="admin-login-wrapper">
        <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
          <div className="glass-panel login-card" style={{ padding: '2.5rem', width: '100%', maxWidth: '450px' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <LogIn size={40} className="text-gold" style={{ marginBottom: '0.75rem' }} />
              <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', fontSize: '1.75rem' }}>Admin <span>Dashboard</span></h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Secure administration portal</p>
            </div>
            
            {loginError && <div style={{ color: '#ff6b6b', background: 'rgba(255,107,107,0.1)', padding: '0.75rem 1rem', borderRadius: '4px', marginBottom: '1.25rem', fontSize: '0.9rem' }}>{loginError}</div>}
            
            <form onSubmit={handleLoginSubmit}>
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input 
                  type="text" 
                  id="username" 
                  className="form-control" 
                  placeholder="Enter username" 
                  value={loginData.username}
                  onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input 
                  type="password" 
                  id="password" 
                  className="form-control" 
                  placeholder="Enter password" 
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Login to Dashboard</button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- DASHBOARD PANEL ----------------
  return (
    <div className="admin-dashboard-wrapper">
      <div className="admin-top-bar bg-dark-sec" style={{ borderBottom: '1px solid var(--border-color)', padding: '1.5rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>Admin <span>Panel</span></h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Logistics & design portfolio manager</p>
          </div>
          <button className="btn btn-secondary" onClick={handleLogout}>Log Out</button>
        </div>
      </div>

      <div className="container" style={{ padding: '3rem 0' }}>
        {/* Alerts */}
        {message.text && (
          <div className={`toast-message ${message.type}`} style={{
            padding: '1rem 1.5rem',
            borderRadius: '4px',
            marginBottom: '2rem',
            background: message.type === 'success' ? 'rgba(37, 211, 102, 0.15)' : 'rgba(255, 107, 107, 0.15)',
            borderLeft: `4px solid ${message.type === 'success' ? 'var(--accent-whatsapp)' : '#ff6b6b'}`,
            color: message.type === 'success' ? 'var(--text-primary)' : '#ff8b8b'
          }}>
            {message.text}
          </div>
        )}

        {/* Tab Controls */}
        <div className="admin-tabs" style={{ display: 'flex', gap: '1.5rem', marginBottom: '2.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
          <button 
            className={`admin-tab-btn ${activeTab === 'inquiries' ? 'active' : ''}`}
            onClick={() => { setActiveTab('inquiries'); setEditingTexture(null); setShowAddForm(false); }}
            style={{
              background: 'transparent',
              border: 'none',
              color: activeTab === 'inquiries' ? 'var(--accent-gold-bright)' : 'var(--text-secondary)',
              fontFamily: 'var(--font-heading)',
              fontSize: '1.2rem',
              cursor: 'pointer',
              paddingBottom: '0.5rem',
              borderBottom: activeTab === 'inquiries' ? '2px solid var(--accent-gold)' : '2px solid transparent',
              transition: 'var(--transition-smooth)'
            }}
          >
            <MessageSquare size={16} style={{ marginRight: '0.5rem', display: 'inline' }} />
            Customer Inquiries ({inquiries.length})
          </button>
          <button 
            className={`admin-tab-btn ${activeTab === 'textures' ? 'active' : ''}`}
            onClick={() => { setActiveTab('textures'); }}
            style={{
              background: 'transparent',
              border: 'none',
              color: activeTab === 'textures' ? 'var(--accent-gold-bright)' : 'var(--text-secondary)',
              fontFamily: 'var(--font-heading)',
              fontSize: '1.2rem',
              cursor: 'pointer',
              paddingBottom: '0.5rem',
              borderBottom: activeTab === 'textures' ? '2px solid var(--accent-gold)' : '2px solid transparent',
              transition: 'var(--transition-smooth)'
            }}
          >
            <Image size={16} style={{ marginRight: '0.5rem', display: 'inline' }} />
            Texture Portfolio ({textures.length})
          </button>
        </div>

        {/* LOADING INDICATOR */}
        {loading && <div style={{ textAlign: 'center', padding: '3rem' }}><div className="spinner" style={{ margin: '0 auto 1rem' }}></div><p>Synchronizing data...</p></div>}

        {/* TAB 1: CUSTOMER INQUIRIES LIST */}
        {!loading && activeTab === 'inquiries' && (
          inquiries.length === 0 ? (
            <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
              <MessageSquare size={48} className="text-gold" style={{ marginBottom: '1rem' }} />
              <h3>No Inquiries Yet</h3>
              <p>When customers fill out the inquiry form, submissions will appear here.</p>
            </div>
          ) : (
            <div className="admin-inquiries-list" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {inquiries.map((inq) => (
                <div key={inq._id} className="glass-panel admin-inq-card" style={{ padding: '1.75rem', position: 'relative' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-primary)' }}>
                        <User size={18} className="text-gold" />
                        {inq.name}
                      </h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
                        <Calendar size={14} />
                        {new Date(inq.createdAt).toLocaleString()}
                      </p>
                    </div>
                    
                    {/* Status Dropdowns / Actions */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span className={`status-badge badge-${inq.status.toLowerCase()}`} style={{
                        padding: '0.25rem 0.75rem',
                        borderRadius: '50px',
                        fontSize: '0.8rem',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        background: inq.status === 'New' ? 'rgba(255, 107, 107, 0.15)' : inq.status === 'Read' ? 'rgba(197, 168, 128, 0.15)' : 'rgba(37, 211, 102, 0.15)',
                        color: inq.status === 'New' ? '#ff6b6b' : inq.status === 'Read' ? 'var(--accent-gold)' : 'var(--accent-whatsapp)',
                        border: `1px solid ${inq.status === 'New' ? 'rgba(255, 107, 107, 0.3)' : inq.status === 'Read' ? 'rgba(197, 168, 128, 0.3)' : 'rgba(37, 211, 102, 0.3)'}`
                      }}>
                        {inq.status}
                      </span>
                      
                      <select 
                        value={inq.status}
                        onChange={(e) => handleUpdateInquiryStatus(inq._id, e.target.value)}
                        className="form-control"
                        style={{ padding: '0.25rem 0.5rem', fontSize: '0.85rem', width: 'auto' }}
                      >
                        <option value="New">Mark New</option>
                        <option value="Read">Mark Read</option>
                        <option value="Replied">Mark Replied</option>
                      </select>

                      <button 
                        onClick={() => handleDeleteInquiry(inq._id)} 
                        style={{ background: 'transparent', border: 'none', color: '#ff6b6b', cursor: 'pointer' }}
                        title="Delete Inquiry"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="inq-body-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem' }}>
                    <div className="inq-contact-sidebar" style={{ borderRight: '1px solid rgba(255,255,255,0.05)', paddingRight: '1.5rem' }}>
                      <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <Phone size={14} className="text-gold" />
                        <a href={`tel:${inq.phone}`} style={{ color: 'var(--text-secondary)' }}>{inq.phone}</a>
                      </p>
                      {inq.email && (
                        <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Mail size={14} className="text-gold" />
                          <a href={`mailto:${inq.email}`} style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{inq.email}</a>
                        </p>
                      )}
                    </div>
                    <div className="inq-msg-box">
                      <h5 style={{ color: 'var(--accent-gold)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FileText size={14} /> Project Details:
                      </h5>
                      <p style={{ whiteSpace: 'pre-line', color: 'var(--text-primary)', fontSize: '0.95rem' }}>{inq.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {/* TAB 2: TEXTURE PORTFOLIO CRUD */}
        {!loading && activeTab === 'textures' && (
          <div>
            {/* Action Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>Manage <span>Textures</span></h3>
              {!showAddForm && !editingTexture && (
                <button className="btn btn-primary" onClick={() => setShowAddForm(true)}>
                  <Plus size={16} />
                  <span>Add New Texture</span>
                </button>
              )}
            </div>

            {/* ADD / EDIT FORM OVERLAYS */}
            {(showAddForm || editingTexture) && (
              <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem', border: '1px solid var(--accent-gold)' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
                  {editingTexture ? 'Edit Texture' : 'Add New Wall Texture'}
                </h3>
                
                <form onSubmit={editingTexture ? handleEditTextureSubmit : handleAddTextureSubmit}>
                  <div className="form-group">
                    <label>Texture Title *</label>
                    <input 
                      type="text" 
                      name="title"
                      className="form-control"
                      value={textureForm.title}
                      onChange={handleTextureFormChange}
                      placeholder="e.g. Venetian Gold Marble Plaster"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Description</label>
                    <textarea 
                      name="description"
                      rows="3"
                      className="form-control"
                      value={textureForm.description}
                      onChange={handleTextureFormChange}
                      placeholder="Enter texture specifications, paint codes, best rooms to apply etc."
                    ></textarea>
                  </div>

                  <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label>Category *</label>
                      <select 
                        name="category"
                        className="form-control"
                        value={textureForm.category}
                        onChange={handleTextureFormChange}
                        required
                      >
                        <option value="Marble">Marble (Venetian, stucco finishes)</option>
                        <option value="Stone">Stone (Travertine, slate, microcement)</option>
                        <option value="Metallic">Metallic (Gold, bronze reflections)</option>
                        <option value="Designer">Designer (Patterns, stencils, reliefs)</option>
                        <option value="Exterior">Exterior (Rough grit, facade stuccos)</option>
                      </select>
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label>{editingTexture ? 'Change Image (Optional)' : 'Upload Texture Image *'}</label>
                      <input 
                        type="file" 
                        name="image"
                        className="form-control"
                        onChange={handleTextureFormChange}
                        accept="image/*"
                        required={!editingTexture} // Required for new only
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                    <button type="submit" className="btn btn-primary">
                      {editingTexture ? 'Save Changes' : 'Upload Design'}
                    </button>
                    <button 
                      type="button" 
                      className="btn btn-secondary"
                      onClick={() => {
                        setShowAddForm(false);
                        setEditingTexture(null);
                        setTextureForm({ title: '', description: '', category: 'Marble', image: null });
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* TEXTURE GRID MANAGER */}
            {textures.length === 0 ? (
              <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                <Image size={48} className="text-gold" style={{ marginBottom: '1rem' }} />
                <h3>No Textures In Portfolio</h3>
                <p>Click "Add New Texture" above to upload your first design photo.</p>
              </div>
            ) : (
              <div className="grid-3">
                {textures.map(texture => (
                  <div key={texture._id} className="glass-panel texture-card-admin" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                    <img 
                      src={getImagePath(texture.imageUrl)} 
                      alt={texture.title} 
                      style={{ width: '100%', height: '200px', objectFit: 'cover', borderBottom: '1px solid var(--border-color)' }} 
                    />
                    <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <span className="texture-card-category" style={{ alignSelf: 'flex-start', marginBottom: '0.5rem', background: 'rgba(197,168,128,0.1)', color: 'var(--accent-gold)', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '0.75rem', padding: '0.2rem 0.5rem' }}>{texture.category}</span>
                      <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{texture.title}</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', flex: 1 }}>{texture.description || 'No description provided.'}</p>
                      
                      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                        <button 
                          className="btn btn-secondary" 
                          style={{ flex: 1, padding: '0.5rem', fontSize: '0.85rem' }}
                          onClick={() => handleEditTextureClick(texture)}
                        >
                          <Edit size={14} />
                          <span>Edit</span>
                        </button>
                        <button 
                          className="btn btn-danger" 
                          style={{ padding: '0.5rem', fontSize: '0.85rem' }}
                          onClick={() => handleDeleteTexture(texture._id)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
