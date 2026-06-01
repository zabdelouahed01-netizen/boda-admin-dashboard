import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

function Overview() {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalDrivers: 0,
    totalRides: 0,
    todayRides: 0,
    totalRevenue: 0,
    todayRevenue: 0,
  });
  const [recentRides, setRecentRides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch stats
      const statsRes = await axios.get('https://boda-backend-wuea.onrender.com/api/admin/stats');
      const statsData = statsRes.data;
      
      setStats({
        totalCustomers: statsData.total_customers || 0,
        totalDrivers: statsData.total_drivers || 0,
        totalRides: statsData.total_rides || 0,
        todayRides: statsData.today_rides || 0,
        totalRevenue: statsData.total_revenue || 0,
        todayRevenue: statsData.today_revenue || 0,
      });
      
      // Fetch recent rides
      const ridesRes = await axios.get('https://boda-backend-wuea.onrender.com/api/admin/recent-rides');
      setRecentRides(ridesRes.data.rides || []);
      
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon, color }) => (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '20px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      flex: 1,
      minWidth: '180px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <p style={{ color: '#64748b', fontSize: '14px', margin: 0 }}>{title}</p>
          <p style={{ fontSize: '28px', fontWeight: 'bold', margin: '10px 0 0 0' }}>
            {loading ? '...' : value}
          </p>
        </div>
        <div style={{
          backgroundColor: color,
          borderRadius: '50%',
          width: '48px',
          height: '48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <span style={{ fontSize: '24px' }}>{icon}</span>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading dashboard...</div>;
  }

  return (
    <div>
      <h1 style={{ marginBottom: '24px' }}>Dashboard Overview</h1>
      
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '30px' }}>
        <StatCard title="Total Customers" value={stats.totalCustomers} icon="👥" color="#e0f2fe" />
        <StatCard title="Total Drivers" value={stats.totalDrivers} icon="🛵" color="#dcfce7" />
        <StatCard title="Total Rides" value={stats.totalRides} icon="🚲" color="#fef3c7" />
        <StatCard title="Today's Rides" value={stats.todayRides} icon="📅" color="#f1f5f9" />
        <StatCard title="Total Revenue" value={`UGX ${stats.totalRevenue?.toLocaleString() || 0}`} icon="💰" color="#fce7f3" />
        <StatCard title="Today's Revenue" value={`UGX ${stats.todayRevenue?.toLocaleString() || 0}`} icon="💵" color="#e0e7ff" />
      </div>

      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '30px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      }}>
        <h3 style={{ marginBottom: '20px' }}>Recent Rides</h3>
        {recentRides.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#64748b' }}>No rides yet</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                <th style={{ textAlign: 'left', padding: '12px' }}>Ride ID</th>
                <th style={{ textAlign: 'left', padding: '12px' }}>Customer</th>
                <th style={{ textAlign: 'left', padding: '12px' }}>Fare</th>
                <th style={{ textAlign: 'left', padding: '12px' }}>Status</th>
                <th style={{ textAlign: 'left', padding: '12px' }}>Date</th>
               </tr>
            </thead>
            <tbody>
              {recentRides.map((ride) => (
                <tr key={ride.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '12px' }}>#{ride.id}</td>
                  <td style={{ padding: '12px' }}>{ride.customer_name || '—'}</td>
                  <td style={{ padding: '12px' }}>UGX {ride.total_fare?.toLocaleString()}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      backgroundColor: ride.status === 'completed' ? '#dcfce7' : '#fef3c7',
                      color: ride.status === 'completed' ? '#166534' : '#92400e',
                    }}>
                      {ride.status || 'pending'}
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

export default Overview;