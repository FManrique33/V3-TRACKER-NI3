import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users, Building, LogOut, List } from 'lucide-react';

const Navbar = ({ userRole, onLogout }) => {
  return (
    <nav className="bg-white shadow-md p-4">
      <div className="container flex justify-between items-center">
        <div className="flex items-center">
          <h1 className="text-xl font-bold text-blue-500 mr-2">TaskMaster Pro</h1>
          <span className="text-sm bg-gray-100 px-2 py-1 rounded">
            {userRole === "admin" ? "Admin" : "Engineer"}
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <NavLink to="/" className={({ isActive }) => 
            `nav-link flex items-center gap-2 ${isActive ? 'active' : ''}`
          }>
            <Home size={18} />
            <span>Tasks</span>
          </NavLink>
          
          <NavLink to="/all-tasks" className={({ isActive }) => 
            `nav-link flex items-center gap-2 ${isActive ? 'active' : ''}`
          }>
            <List size={18} />
            <span>All Tasks</span>
          </NavLink>

          <NavLink to="/engineers" className={({ isActive }) => 
            `nav-link flex items-center gap-2 ${isActive ? 'active' : ''}`
          }>
            <Users size={18} />
            <span>Engineers</span>
          </NavLink>
          
          <NavLink to="/buildings" className={({ isActive }) => 
            `nav-link flex items-center gap-2 ${isActive ? 'active' : ''}`
          }>
            <Building size={18} />
            <span>Buildings</span>
          </NavLink>
          
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;