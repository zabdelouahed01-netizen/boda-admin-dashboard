import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Earnings() {
  const [earnings, setEarnings] = useState({ total: 0, commission: 0, thisMonth: 0 });
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const statsRes = await axios.get('https://boda-backend-wuea.onrender.com/api/admin/stats');
      const stats = statsRes.data;
      
      setEarnings({
        total: stats.total_revenue || 0,
        commission: (stats.total_revenue || 0) * 0.2,
        thisMonth: stats.today_revenue || 0,
      });
      
      const ridesRes = await axios.get('https://boda-backend-wuea.onrender.com/api/admin/all-rides');
      const rides = ridesRes.data.rides || [];
      
      const transactionsData = rides.map(ride => ({
        id: ride.id,
        description: `Trip #${ride.id}`,
        amount: ride.total_fare || 0,
        type: 'credit',
        date: ride.created_at,
      }));
      
      setTransactions(transactionsData);
    } catch (error) {
      console.error('Error fetching earnings:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading earnings...</div>;
  }

  return (
    <div>
      <h1>Earnings Reports</h1>
      
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px', flexWrap: 'wrap' }}>
        <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', flex: 1, minWidth: '200px' }}>
          <p style={{ color: '#64748b' }}>Total Revenue</p>
          <p style={{ fontSize: '28px', fontWeight: 'bold' }}>UGX {earnings.total.toLocaleString()}</p>
        </div>
        <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', flex: 1, minWidth: '200px' }}>
          <p style={{ color: '#64748b' }}>This Month</p>
          <p style={{ fontSize: '28px', fontWeight: 'bold' }}>UGX {earnings.thisMonth.toLocaleString()}</p>
        </div>
        <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', flex: 1, minWidth: '200px' }}>
          <p style={{ color: '#64748b' }}>Commission (20%)</p>
          <p style={{ fontSize: '28px', fontWeight: 'bold' }}>UGX {earnings.commission.toLocaleString()}</p>
        </div>
      </div>

      <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', marginTop: '20px' }}>
        <h3>Transaction History</h3>
        {transactions.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#64748b' }}>No transactions yet</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                <th style={{ textAlign: 'left', padding: '12px' }}>ID</th>
                <th style={{ textAlign: 'left', padding: '12px' }}>Description</th>
                <th style={{ textAlign: 'left', padding: '12px' }}>Amount</th>
                <th style={{ textAlign: 'left', padding: '12px' }}>Date</th>
               </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '12px' }}>#{tx.id}</td>
                  <td style={{ padding: '12px' }}>{tx.description}</td>
                  <td style={{ padding: '12px', color: '#10b981' }}>UGX {tx.amount.toLocaleString()}</td>
                  <td style={{ padding: '12px' }}>{new Date(tx.date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Earnings;