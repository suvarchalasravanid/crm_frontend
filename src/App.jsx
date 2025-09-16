import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import Campaigns from './pages/Campaigns';
function App(){
  const token = localStorage.getItem('token');
  return (
    <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/" element={token ? <Dashboard/> : <Navigate to="/login"/>} />
      <Route path="/customers" element={token ? <Customers/> : <Navigate to="/login"/>} />
      <Route path="/campaigns" element={token ? <Campaigns/> : <Navigate to="/login"/>} />
    </Routes>
  );
}
export default App;