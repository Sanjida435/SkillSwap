import React, { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Browse() {
  const [users, setUsers] = useState([]);
  const [activeUser, setActiveUser] = useState(null);
  const [skillOffered, setSkillOffered] = useState('');
  const [skillWanted, setSkillWanted] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await api.get('/users');
      setUsers(res.data);
    };
    fetchUsers();
  }, []);

  const openRequestForm = (user) => {
    setActiveUser(user);
    setSkillOffered('');
    setSkillWanted(user.skillsOffered?.[0] || '');
    setStatus('');
  };

  const sendRequest = async (e) => {
    e.preventDefault();
    try {
      await api.post('/requests', {
        receiverId: activeUser.id,
        skillOffered,
        skillWanted,
        message: ''
      });
      setStatus('Request sent!');
    } catch (err) {
      setStatus(err.response?.data?.message || 'Failed to send request');
    }
  };

   return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '32px 16px' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, marginBottom: 8 }}>Find Your Perfect Skill Exchange</h1>
        <p style={{ color: '#64748b' }}>Connect with talented students and exchange skills to grow together</p>
      </div>

      <p style={{ color: '#475569', marginBottom: 16 }}>👥 {users.length} people available</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
        {users.map((u) => (
          <div key={u.id} style={cardStyle}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={avatarStyle}>{u.name?.[0]?.toUpperCase()}</div>
              <div>
                <h3 style={{ margin: 0, fontSize: 16 }}>{u.name}</h3>
              </div>
            </div>

            {u.bio && <p style={{ color: '#64748b', fontSize: 13, marginBottom: 10 }}>{u.bio}</p>}

            <p style={labelStyle}>Skills Offered</p>
            <div style={badgeRow}>
              {u.skillsOffered.length > 0
                ? u.skillsOffered.map((s, i) => <span key={i} style={badgeBlue}>{s}</span>)
                : <span style={{ fontSize: 12, color: '#94a3b8' }}>Not specified</span>}
            </div>

            <p style={labelStyle}>Skills Wanted</p>
            <div style={badgeRow}>
              {u.skillsWanted.length > 0
                ? u.skillsWanted.map((s, i) => <span key={i} style={badgeGray}>{s}</span>)
                : <span style={{ fontSize: 12, color: '#94a3b8' }}>Not specified</span>}
            </div>

            <button onClick={() => openRequestForm(u)} style={buttonStyle}>Request Swap</button>

            {activeUser?.id === u.id && (
              <form onSubmit={sendRequest} style={{ marginTop: 12 }}>
                <label style={{ fontSize: 13 }}>Skill you'll offer</label>
                <input value={skillOffered} onChange={(e) => setSkillOffered(e.target.value)} required style={inputStyle} />
                <label style={{ fontSize: 13 }}>Skill you want from them</label>
                <input value={skillWanted} onChange={(e) => setSkillWanted(e.target.value)} required style={inputStyle} />
                <button type="submit" style={buttonStyle}>Send Request</button>
                {status && <p style={{ fontSize: 13 }}>{status}</p>}
              </form>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const cardStyle = { border: '1px solid #e2e8f0', borderRadius: '10px', padding: '16px', background: '#fff' };
const avatarStyle = { width: 40, height: 40, borderRadius: '50%', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#475569' };
const labelStyle = { fontSize: 12, color: '#64748b', margin: '8px 0 4px' };
const badgeRow = { display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 4 };
const badgeBlue = { background: '#2563eb', color: '#fff', fontSize: 12, padding: '3px 10px', borderRadius: '999px' };
const badgeGray = { background: '#f1f5f9', color: '#334155', fontSize: 12, padding: '3px 10px', borderRadius: '999px' };
const inputStyle = { display: 'block', width: '100%', padding: '8px', marginBottom: '10px', boxSizing: 'border-box' };
const buttonStyle = { width: '100%', marginTop: 10, padding: '8px 16px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' };