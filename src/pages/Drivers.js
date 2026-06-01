import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [pendingDrivers, setPendingDrivers] = useState([]);
  const [activeTab, setActiveTab] = useState('pending');
  const [loading, setLoading] = useState(true);
  const [approving, setApproving] = useState(false);

  const API_URL = 'https://boda-backend-wuea.onrender.com/api/admin';

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [pendingRes, allRes] = await Promise.all([
        axios.get(`${API_URL}/pending-drivers`),
        axios.get(`${API_URL}/all-drivers`),
      ]);
      setPendingDrivers(pendingRes.data.drivers || []);
      setDrivers(allRes.data.drivers || []);
    } catch (error) {
      console.error('Error fetching drivers:', error);
      alert('Failed to load drivers. Check if backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const approveDriver = async (driverId) => {
    if (!window.confirm('Approve this driver?')) return;
    
    setApproving(true);
    try {
      await axios.put(`${API_URL}/approve-driver/${driverId}`);
      alert('Driver approved successfully!');
      fetchData();
    } catch (error) {
      alert('Failed to approve driver: ' + (error.response?.data?.error || error.message));
    } finally {
      setApproving(false);
    }
  };

  const rejectDriver = async (driverId) => {
    const reason = prompt('Enter rejection reason:');
    if (!reason) return;
    
    setApproving(true);
    try {
      await axios.put(`${API_URL}/reject-driver/${driverId}`, { reason });
      alert('Driver rejected');
      fetchData();
    } catch (error) {
      alert('Failed to reject driver: ' + (error.response?.data?.error || error.message));
    } finally {
      setApproving(false);
    }
  };

  const renderDriverTable = (driverList, showActions = false) => (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr style={{ borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
          <th style={{ textAlign: 'left', padding: '12px' }}>ID</th>
          <th style={{ textAlign: 'left', padding: '12px' }}>Name</th>
          <th style={{ textAlign: 'left', padding: '12px' }}>Phone</th>
          <th style={{ textAlign: 'left', padding: '12px' }}>Vehicle</th>
          <th style={{ textAlign: 'left', padding: '12px' }}>Registered</th>
          {showActions && <th style={{ textAlign: 'left', padding: '12px' }}>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {driverList.length === 0 ? (
          <tr>
            <td colSpan={showActions ? 6 : 5} style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
              No drivers found
            </td>
          </tr>
        ) : (
          driverList.map((driver) => (
            <tr key={driver.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
              <td style={{ padding: '12px' }}>#{driver.id}</td>
              <td style={{ padding: '12px' }}>{driver.full_name || '—'}</td>
              <td style={{ padding: '12px' }}>{driver.phone_number}</td>
              <td style={{ padding: '12px' }}>{driver.vehicle_type || '—'}</td>
              <td style={{ padding: '12px' }}>{new Date(driver.created_at).toLocaleDateString()}</td>
              {showActions && (
                <td style={{ padding: '12px' }}>
                  <button
                    onClick={() => approveDriver(driver.id)}
                    disabled={approving}
                    style={{
                      padding: '6px 16px',
                      backgroundColor: '#22c55e',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      marginRight: '8px',
                    }}
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => rejectDriver(driver.id)}
                    disabled={approving}
                    style={{
                      padding: '6px 16px',
                      backgroundColor: '#ef4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                    }}
                  >
                    Reject
                  </button>
                </td>
              )}
            </tr>
          ))
        )}
      </tbody>
    </table>
  );

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading drivers...</div>;
  }

  return (
    <div>
      <h1 style={{ marginBottom: '24px' }}>Drivers Management</h1>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '24px', borderBottom: '1px solid #e2e8f0' }}>
        <button
          onClick={() => setActiveTab('pending')}
          style={{
            padding: '10px 20px',
            backgroundColor: activeTab === 'pending' ? '#f97316' : 'transparent',
            color: activeTab === 'pending' ? 'white' : '#64748b',
            border: 'none',
            borderRadius: '8px 8px 0 0',
            cursor: 'pointer',
          }}
        >
          Pending Review ({pendingDrivers.length})
        </button>
        <button
          onClick={() => setActiveTab('all')}
          style={{
            padding: '10px 20px',
            backgroundColor: activeTab === 'all' ? '#f97316' : 'transparent',
            color: activeTab === 'all' ? 'white' : '#64748b',
            border: 'none',
            borderRadius: '8px 8px 0 0',
            cursor: 'pointer',
          }}
        >
          All Drivers ({drivers.length})
        </button>
      </div>

      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      }}>
        {activeTab === 'pending' && (
          <>
            <h3 style={{ marginBottom: '16px' }}>Driver Applications Pending Review</h3>
            {renderDriverTable(pendingDrivers, true)}
          </>
        )}
        {activeTab === 'all' && (
          <>
            <h3 style={{ marginBottom: '16px' }}>All Drivers</h3>
            {renderDriverTable(drivers, false)}
          </>
        )}
      </div>
    </div>
  );
}

export default Drivers;