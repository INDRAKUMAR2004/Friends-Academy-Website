import React, { useEffect, useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  FileText,
  Image,
  LogOut,
  BookA
} from 'lucide-react';
import { signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

import { auth, db } from '../firebase/firebase';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.jpg';
import { ModuleNode } from 'vite';

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [checkingRole, setCheckingRole] = useState(true);

  /* ---------------- ADMIN AUTH + ROLE CHECK ---------------- */
  useEffect(() => {
    const checkAdmin = async () => {
      if (loading) return;

      if (!user) {
        navigate('/admin/login', { replace: true });
        return;
      }

      const ref = doc(db, 'users', user.uid);
      const snap = await getDoc(ref);

      if (!snap.exists() || snap.data().role !== 'admin') {
        await signOut(auth);
        navigate('/admin/login', { replace: true });
        return;
      }

      setCheckingRole(false);
    };

    checkAdmin();
  }, [user, loading, navigate]);

  /* ---------------- CLOSE SIDEBAR ON ROUTE CHANGE ---------------- */
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location]);

  /* ---------------- LOGOUT ---------------- */
  const handleLogout = async () => {
    await signOut(auth);
    navigate('/admin/login', { replace: true });
  };

  /* ---------------- LOADING STATES ---------------- */
  if (loading || checkingRole) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#f3f4f6]">
        <span className="text-gray-500 text-sm">Checking admin access…</span>
      </div>
    );
  }

  /* ---------------- NAV ITEMS ---------------- */
  const navItems = [
    { path: '/admin/dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/user-access', name: 'User Access', icon: Users },
    { path: '/admin/add-module', name: 'Add Module', icon: BookOpen },
    { path: '/admin/study-material', name: 'Study Material', icon: BookOpen },
    { path: '/admin/tests', name: 'Tests', icon: FileText },
    { path: '/admin/app-banner', name: 'App Banner', icon: Image }
  ];

  return (
    <div className="flex h-screen bg-[#f3f4f6] font-sans overflow-hidden">

      {/* Mobile Hamburger */}
      <button
        onClick={() => setIsSidebarOpen(true)}
        className="md:hidden fixed top-4 left-4 z-40 p-2.5 bg-white text-[#0b2913] rounded-xl shadow-lg"
      >
        ☰
      </button>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed md:static inset-y-0 left-0 z-50 transform transition-transform
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        <div className="h-full md:h-[calc(100vh-2rem)] md:m-4 md:w-72 bg-white flex flex-col md:rounded-[2rem] shadow-xl">

          {/* Header */}
          <div className="px-6 pt-8 pb-6 text-center">
            <img src={logo} className="h-20 w-20 mx-auto rounded-2xl shadow" />
            <h1 className="font-bold text-xl mt-3 text-[#0b2913]">Friends Academy</h1>
            <p className="text-xs text-gray-400 uppercase">Admin Portal</p>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-4 space-y-2">
            {navItems.map(item => {
              const Icon = item.icon;
              const active = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-5 py-3 rounded-2xl transition
                  ${active
                    ? 'bg-[#0b2913] text-white shadow-lg'
                    : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-semibold text-sm">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="p-4">
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-5 py-3 rounded-2xl text-gray-400 hover:bg-red-50 hover:text-red-500"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-semibold text-sm">Logout</span>
            </button>
          </div>

        </div>
      </div>

      {/* Main */}
      <div className="flex-1 overflow-auto">
        <div className="p-4 md:p-8 max-w-7xl mx-auto pt-20 md:pt-8">
          <Outlet />
        </div>
      </div>

    </div>
  );
};

export default AdminLayout;
