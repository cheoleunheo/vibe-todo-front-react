import React from 'react';
import './StatsCards.css';

const StatsCards = ({ stats }) => {
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="stats-container">
      <div className="stat-card">
        <div className="stat-icon">
          <i className="fas fa-list"></i>
        </div>
        <div className="stat-info">
          <h3>{stats.total || 0}</h3>
          <p>전체 할일</p>
        </div>
      </div>
      
      <div className="stat-card">
        <div className="stat-icon completed">
          <i className="fas fa-check-circle"></i>
        </div>
        <div className="stat-info">
          <h3>{stats.completed || 0}</h3>
          <p>완료된 할일</p>
        </div>
      </div>
      
      <div className="stat-card">
        <div className="stat-icon pending">
          <i className="fas fa-clock"></i>
        </div>
        <div className="stat-info">
          <h3>{stats.incomplete || 0}</h3>
          <p>진행 중인 할일</p>
        </div>
      </div>
      
      <div className="stat-card">
        <div className="stat-icon rate">
          <i className="fas fa-percentage"></i>
        </div>
        <div className="stat-info">
          <h3>{completionRate}%</h3>
          <p>완료율</p>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;
