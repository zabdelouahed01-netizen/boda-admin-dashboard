import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Rides() {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRides();
  }, []);

  const fetchRides = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://boda-backend-wuea.onrender.com/api/admin/all-rides');
      setRides(response.data.rides || []);
    } catch (error) {
      console.error('Error fetching rides:', error);
      setRides([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading rides...</div>;
  }

  return (
    <div>
      <h1>Rides Management</h1>
      <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', marginTop: '20px' }}>
        {rides.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#64748b' }}>No rides yet</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                <th style={{ textAlign: 'left', padding: '12px' }}>Ride ID</th>
                <th style={{ textAlign: 'left', padding: '12px' }}>Customer</th>
                <th style={{ textAlign: 'left', padding: '12px' }}>Driver</th>
                <th style={{ textAlign: 'left', padding: '12px' }}>Fare</th>
                <th style={{ textAlign: 'left', padding: '12px' }}>Status</th>
                <th style={{ textAlign: 'left', padding: '12px' }}>Date</th>
               </tr>
            </thead>
            <tbody>
              {rides.map((ride) => (
                <tr key={ride.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '12px' }}>#{ride.id}</td>
                  <td style={{ padding: '12px' }}>{ride.customer_name || '—'}</td>
                  <td style={{ padding: '12px' }}>{ride.driver_name || '—'}</td>
                  <td style={{ padding: '12px' }}>UGX {ride.total_fare?.toLocaleString() || 0}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      backgroundColor: ride.status === 'completed' ? '#dcfce7' : ride.status === 'in_progress' ? '#fef3c7' : '#fee2e2',
                      color: ride.status === 'completed' ? '#166534' : ride.status === 'in_progress' ? '#92400e' : '#991b1b',
                    }}>
                      {ride.status}
                    </span>
                  </td>
                  <td style={{ padding: '12px' }}>{new Date(ride.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Rides;