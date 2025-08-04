import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import OwnerDashboard from './components/Dashboard/OwnerDashboard';
import UserDashboard from './components/Dashboard/UserDashboard';
import StoreList from './components/Store/StoreList';
import UpdatePassword from './components/User/UpdatePassword';

const PrivateRoute = ({ children, role }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
};

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" element={
          <PrivateRoute role="admin"><AdminDashboard /></PrivateRoute>
        } />
        <Route path="/owner" element={
          <PrivateRoute role="owner"><OwnerDashboard /></PrivateRoute>
        } />
        <Route path="/user" element={
          <PrivateRoute role="user"><UserDashboard /></PrivateRoute>
        } />
        <Route path="/stores" element={
          <PrivateRoute><StoreList /></PrivateRoute>
        } />
        <Route path="/update-password" element={
          <PrivateRoute><UpdatePassword /></PrivateRoute>
        } />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}