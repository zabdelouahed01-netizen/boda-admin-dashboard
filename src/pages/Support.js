import React, { useState } from 'react';

function Support() {
  const [tickets] = useState([]);

  return (
    <div>
      <h1>Support Chat</h1>
      <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', marginTop: '20px' }}>
        <p style={{ textAlign: 'center', color: '#64748b' }}>No support tickets yet</p>
      </div>
    </div>
  );
}

export default Support;