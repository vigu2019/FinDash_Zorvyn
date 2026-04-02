import React, { useState, useRef, useEffect } from 'react';
import { Menu, Moon, Sun, User, ChevronDown, Check } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';

const Header = ({ toggleSidebar }) => {
  const { theme, toggleTheme, role, setRole } = useDashboard();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="header glass">
      <button className="menu-btn" onClick={toggleSidebar}>
        <Menu size={24} />
      </button>

      <div className="header-right">
        <div className="custom-dropdown" ref={dropdownRef}>
          <button 
            className="dropdown-trigger"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <User size={18} />
            <span>{role === 'admin' ? 'Admin Mode' : 'Viewer Mode'}</span>
            <ChevronDown size={16} className={`chevron ${dropdownOpen ? 'open' : ''}`} />
          </button>
          
          {dropdownOpen && (
            <div className="dropdown-menu glass">
              <button 
                className={`dropdown-item ${role === 'viewer' ? 'active' : ''}`}
                onClick={() => { setRole('viewer'); setDropdownOpen(false); }}
              >
                <span>Viewer Mode</span>
                {role === 'viewer' && <Check size={16} />}
              </button>
              <button 
                className={`dropdown-item ${role === 'admin' ? 'active' : ''}`}
                onClick={() => { setRole('admin'); setDropdownOpen(false); }}
              >
                <span>Admin Mode</span>
                {role === 'admin' && <Check size={16} />}
              </button>
            </div>
          )}
        </div>

        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
