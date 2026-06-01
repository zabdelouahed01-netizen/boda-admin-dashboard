import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  IconLayoutDashboard,
  IconUsers,
  IconUserCircle,
  IconMotorbike,
  IconCash,
  IconMessage,
  IconLogout,
} from '@tabler/icons-react';

function MainLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: '/', name: 'Overview', icon: <IconLayoutDashboard size={20} /> },
    { path: '/drivers', name: 'Drivers', icon: <IconMotorbike size={20} /> },
    { path: '/customers', name: 'Customers', icon: <IconUsers size={20} /> },
    { path: '/rides', name: 'Rides', icon: <IconMotorbike size={20} /> },
    { path: '/earnings', name: 'Earnings', icon: <IconCash size={20} /> },
    { path: '/support', name: 'Support Chat', icon: <IconMessage size={20} /> },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <div style={{
        width: collapsed ? '80px' : '260px',
        backgroundColor: '#1e293b',
        color: 'white',
        transition: 'width 0.3s',
        display: 'flex',
        flexDirection: 'column',
      }}>
        <div style={{ padding: '20px', textAlign: 'center', borderBottom: '1px solid #334155' }}>
          {!collapsed && <h2 style={{ color: 'white', margin: 0 }}>Boda Admin</h2>}
          {collapsed && <h2 style={{ color: 'white', margin: 0 }}>🚀</h2>}
        </div>
        
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            margin: '10px',
            padding: '8px',
            backgroundColor: '#334155',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        >
          {collapsed ? '→' : '←'}
        </button>

        <nav style={{ flex: 1, marginTop: '20px' }}>
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 20px',
                color: location.pathname === item.path ? '#f97316' : '#94a3b8',
                backgroundColor: location.pathname === item.path ? '#334155' : 'transparent',
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
            >
              {item.icon}
              {!collapsed && <span>{item.name}</span>}
            </Link>
          ))}
        </nav>

        <div style={{ padding: '20px', borderTop: '1px solid #334155' }}>
          <Link
            to="/login"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: '#94a3b8',
              textDecoration: 'none',
            }}
          >
            <IconLogout size={20} />
            {!collapsed && <span>Logout</span>}
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, backgroundColor: '#f1f5f9' }}>
        <div style={{ padding: '20px' }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default MainLayout;