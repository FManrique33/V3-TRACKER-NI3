import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import TasksPage from './pages/TasksPage';
import EngineersPage from './pages/EngineersPage';
import BuildingsPage from './pages/BuildingsPage';
import AllTasksPage from './pages/AllTasksPage';
import { Lock, AlertCircle } from 'lucide-react';
import { supabase } from './utils/supabaseClient'; // Import supabase client

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [accessCode, setAccessCode] = useState('');
  const [error, setError] = useState('');
  
  const handleLogin = (e) => {
    e.preventDefault();
    
    if (accessCode === '0000') {
      setUserRole('admin');
      setIsLoggedIn(true);
      setError('');
    } else if (accessCode === '1111') {
      setUserRole('engineer');
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Invalid access code. Please try again.');
    }
  };
  
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setAccessCode('');
  };
  
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <motion.div 
          className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock size={40} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Task Management System</h1>
            <p className="text-gray-600 mt-2">Enter your access code to continue</p>
          </div>
          
          {error && (
            <motion.div 
              className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 flex items-center"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
            >
              <AlertCircle className="mr-2" size={20} />
              {error}
            </motion.div>
          )}
          
          <form onSubmit={handleLogin}>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Access Code
              </label>
              <input
                type="password"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                placeholder="Enter your access code"
                className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
              <p className="text-sm text-gray-500 mt-2">
                Use code "0000" for admin access or "1111" for engineer access
              </p>
            </div>
            
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition-colors"
            >
              Log In
            </button>
          </form>
        </motion.div>
      </div>
    );
  }
  
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar userRole={userRole} onLogout={handleLogout} />
        
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<TasksPage userRole={userRole} />} />
            <Route path="/all-tasks" element={<AllTasksPage />} />
            <Route path="/engineers" element={<EngineersPage />} />
            <Route path="/buildings" element={<BuildingsPage userRole={userRole} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
};

export default App;