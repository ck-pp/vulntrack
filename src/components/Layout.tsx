import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { useAuth } from '../contexts/AuthContext';

export const Layout = () => {
  const { user } = useAuth();

  return (
    <div className="app-layout flex-col">
      <Navbar />
      <div className="flex" style={{ flex: 1, overflow: 'hidden' }}>
        {user && <Sidebar />}
        <main className="main-content" style={{ overflowY: 'auto' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
