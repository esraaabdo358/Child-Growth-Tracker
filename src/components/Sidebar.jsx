import React from 'react';
import { FiHome, FiUsers, FiFileText, FiSettings, FiActivity, FiLogOut } from 'react-icons/fi';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const menuItems = [
    { name: 'الرئيسية', icon: <FiHome />, path: '/' },
    { name: 'أطفالي', icon: <FiUsers />, path: '/' },
    { name: 'التقارير', icon: <FiFileText />, path: '/reports' },
    { name: 'أمراض الحمل', icon: <FiActivity />, path: '/maternal-diseases' },
    { name: 'الإعدادات', icon: <FiSettings />, path: '/settings' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <div className="w-64 bg-white border-l border-gray-100 flex-col hidden md:flex h-full">
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="bg-gradient-to-br from-[#6063ee] to-[#764ba2] p-2.5 rounded-xl text-white shadow-lg shadow-indigo-200">
          <FiActivity className="text-2xl" />
        </div>
        <span className="text-xl font-extrabold text-gray-800 tracking-tight text-center">
          Children <span className="text-[#1a73e8]">Growth</span>
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-4 space-y-1.5">
        {menuItems.map((item, index) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={index}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 font-semibold ${
                isActive
                  ? 'bg-gradient-to-r from-[#6063ee] to-[#7c7ff0] text-white shadow-md shadow-indigo-200'
                  : 'text-gray-500 hover:bg-indigo-50 hover:text-[#6063ee]'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Info + Logout */}
      <div className="p-4 border-t border-gray-100 mt-auto space-y-3">
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6063ee] to-[#764ba2] text-white flex items-center justify-center font-bold text-sm shadow">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-gray-800 truncate">{user?.name || 'مستخدم'}</p>
            <p className="text-xs text-gray-400 truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-red-400 hover:bg-red-50 hover:text-red-600 transition-all duration-200 font-semibold"
        >
          <FiLogOut className="text-lg" />
          <span>تسجيل الخروج</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
