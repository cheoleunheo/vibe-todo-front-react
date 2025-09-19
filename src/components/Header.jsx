import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import './Header.css';

const Header = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="header">
      <div className="header-content">
        <h1><i className="fas fa-tasks"></i> 할일 관리</h1>
        <div className="header-actions">
          <span className="user-info">
            <i className="fas fa-user"></i>
            <span>{user?.username}</span>
          </span>
          <button 
            className="btn btn-secondary" 
            onClick={handleLogout}
            aria-label="로그아웃"
          >
            <i className="fas fa-sign-out-alt"></i> 로그아웃
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
