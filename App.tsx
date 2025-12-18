
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import Scanning from './pages/Scanning';
import Enumeration from './pages/Enumeration';
import Exploitation from './pages/Exploitation';
import Reporting from './pages/Reporting';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import { ThemeProvider } from './ThemeContext';

const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0b] text-slate-900 dark:text-slate-200 transition-colors duration-300">
      <Sidebar />
      <div className="pl-64 flex flex-col min-h-screen">
        <Topbar />
        <main className="flex-1 mt-16 p-8 overflow-y-auto cyber-grid">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/scanning" element={<Scanning />} />
            <Route path="/enumeration" element={<Enumeration />} />
            <Route path="/exploitation" element={<Exploitation />} />
            <Route path="/reporting" element={<Reporting />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
