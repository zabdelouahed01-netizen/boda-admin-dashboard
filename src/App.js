import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Overview from './pages/Overview';
import Drivers from './pages/Drivers';
import Customers from './pages/Customers';
import Rides from './pages/Rides';
import Earnings from './pages/Earnings';
import Support from './pages/Support';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Overview />} />
          <Route path="drivers" element={<Drivers />} />
          <Route path="customers" element={<Customers />} />
          <Route path="rides" element={<Rides />} />
          <Route path="earnings" element={<Earnings />} />
          <Route path="support" element={<Support />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;