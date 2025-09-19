import React, { useState, useEffect } from 'react';
import './Notification.css';

const Notification = ({ message, type = 'success', onClose, duration = 3000 }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (message) {
      setIsVisible(true);
      
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => {
          onClose?.();
        }, 300); // 애니메이션 완료 후 제거
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [message, duration, onClose]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose?.();
    }, 300);
  };

  if (!message) return null;

  return (
    <div className={`notification ${type} ${isVisible ? 'show' : ''}`}>
      <span className="notification-message">{message}</span>
      <button className="notification-close" onClick={handleClose} aria-label="알림 닫기">
        <i className="fas fa-times"></i>
      </button>
    </div>
  );
};

export default Notification;
