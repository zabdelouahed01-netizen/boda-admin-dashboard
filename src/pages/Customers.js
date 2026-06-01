import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = 'https://boda-backend-wuea.onrender.com/api/admin';

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/all-riders`);
      setCustomers(response.data.riders || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching customers:', err);
      setError('Failed to load customers');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading customers...</div>;
  }

  if (error) {
    return <div style={{ textAlign: 'center', padding: '50px', color: 'red' }}>{error}</div>;
  }

  return (
    <div>
      <h1>Customers</h1>
      <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', marginTop: '20px' }}>
        {customers.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#64748b' }}>No customers yet</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                <th style={{ textAlign: 'left', padding: '12px' }}>ID</th>
                <th style={{ textAlign: 'left', padding: '12px' }}>Name</th>
                <th style={{ textAlign: 'left', padding: '12px' }}>Phone</th>
                <th style={{ textAlign: 'left', padding: '12px' }}>Total Rides</th>
                <th style={{ textAlign: 'left', padding: '12px' }}>Joined</th>
               </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '12px' }}>#{customer.id}</td>
                  <td style={{ padding: '12px' }}>{customer.full_name || '—'}</td>
                  <td style={{ padding: '12px' }}>{customer.phone_number}</td>
                  <td style={{ padding: '12px' }}>{customer.total_rides || 0}</td>
                  <td style={{ padding: '12px' }}>{new Date(customer.created_at).toLocaleDateString()}</td>
                 </tr>
              ))}
            </tbody>
           </table>
        )}
      </div>
    </div>
  );
}

export default Customers;