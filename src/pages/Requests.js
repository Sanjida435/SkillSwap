import React, { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Requests() {
  const [data, setData] = useState({ sent: [], received: [] });

  const fetchRequests = async () => {
    const res = await api.get('/requests');
    setData(res.data);
  };

  useEffect(() => { fetchRequests(); }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/requests/${id}`, { status });
    fetchRequests();
  };

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', padding: '0 16px' }}>
      <h2>Received Requests</h2>
      {data.received.length === 0 && <p>No requests received yet.</p>}
      {data.received.map((r) => (
        <div key={r.id} style={cardStyle}>
          <p><strong>{r.sender?.name}</strong> wants to learn <strong>{r.skillWanted}</strong> and offers to teach <strong>{r.skillOffered}</strong></p>
          <p>Status: <span style={{ fontWeight: 'bold' }}>{r.status}</span></p>
          {r.status === 'pending' && (
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => updateStatus(r.id, 'accepted')} style={acceptBtn}>Accept</button>
              <button onClick={() => updateStatus(r.id, 'rejected')} style={rejectBtn}>Reject</button>
            </div>
          )}
        </div>
      ))}

      <h2 style={{ marginTop: 32 }}>Sent Requests</h2>
      {data.sent.length === 0 && <p>You haven't sent any requests yet.</p>}
      {data.sent.map((r) => (
        <div key={r.id} style={cardStyle}>
          <p>You offered <strong>{r.skillOffered}</strong> to <strong>{r.receiver?.name}</strong> for <strong>{r.skillWanted}</strong></p>
          <p>Status: <span style={{ fontWeight: 'bold' }}>{r.status}</span></p>
        </div>
      ))}
    </div>
  );
}

const cardStyle = { border: '1px solid #e2e8f0', borderRadius: '8px', padding: '16px', marginBottom: '12px' };
const acceptBtn = { padding: '6px 14px', background: '#16a34a', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' };
const rejectBtn = { padding: '6px 14px', background: '#dc2626', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' };
