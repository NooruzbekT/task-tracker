import React from 'react';
import { useNotifications } from '../context/NotificationContext';
import './Notification.css';

function Notification() {
  const { notifications, removeNotification } = useNotifications();

  if (notifications.length === 0) return null;

  return (
    <div className="notifications-container">
      {notifications.map(n => (
        <div key={n.id} className={`notification notification-${n.type}`}>
          <span>{n.message}</span>
          <button className="notification-close" onClick={() => removeNotification(n.id)}>✕</button>
        </div>
      ))}
    </div>
  );
}

export default Notification;
