import React, { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [bio, setBio] = useState('');
  const [skillsOffered, setSkillsOffered] = useState('');
  const [skillsWanted, setSkillsWanted] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await api.get('/users/me');
      setProfile(res.data);
      setBio(res.data.bio || '');
      setSkillsOffered((res.data.skillsOffered || []).join(', '));
      setSkillsWanted((res.data.skillsWanted || []).join(', '));
    };
    fetchProfile();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/users/me', {
        bio,
        skillsOffered: skillsOffered.split(',').map(s => s.trim()).filter(Boolean),
        skillsWanted: skillsWanted.split(',').map(s => s.trim()).filter(Boolean)
      });
      setProfile(res.data);
      setMessage('Profile updated!');
    } catch (err) {
      setMessage('Something went wrong');
    }
  };

  if (!profile) return <p style={{ padding: 24 }}>Loading...</p>;

  return (
    <div style={{ maxWidth: 500, margin: '40px auto' }}>
      <h2>My Profile</h2>
      <p><strong>Name:</strong> {profile.name}</p>
      <p><strong>Email:</strong> {profile.email}</p>

      {message && <p style={{ color: 'green' }}>{message}</p>}

      <form onSubmit={handleSave}>
        <label>Bio</label>
        <textarea value={bio} onChange={(e) => setBio(e.target.value)} style={inputStyle} rows={3} />

        <label>Skills you can teach (comma separated)</label>
        <input value={skillsOffered} onChange={(e) => setSkillsOffered(e.target.value)} placeholder="e.g. JavaScript, Guitar" style={inputStyle} />

        <label>Skills you want to learn (comma separated)</label>
        <input value={skillsWanted} onChange={(e) => setSkillsWanted(e.target.value)} placeholder="e.g. Photoshop, Public Speaking" style={inputStyle} />

        <button type="submit" style={buttonStyle}>Save Changes</button>
      </form>
    </div>
  );
}

const inputStyle = { display: 'block', width: '100%', padding: '10px', marginBottom: '16px', boxSizing: 'border-box' };
const buttonStyle = { padding: '10px 20px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' };
