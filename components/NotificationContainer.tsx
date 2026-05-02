
import React, { useState, useEffect } from 'react';
import { useNotification } from '../contexts/NotificationContext';
import { CheckIcon, CloseIcon } from './icons';

const NotificationContainer: React.FC = () => {
  const { notifications } = useNotification();
  const [visibleNotifications, setVisibleNotifications] = useState<typeof notifications>([]);

  useEffect(() => {
    setVisibleNotifications(notifications);
  }, [notifications]);

  return (
    <>
      <div className="fixed top-24 right-6 z-[200] space-y-3">
        {visibleNotifications.map((notification) => (
          <div
            key={notification.id}
            className="notification-item animate-toast-in bg-slate-800/80 backdrop-blur-md border border-white/20 text-white rounded-lg shadow-2xl p-4 flex items-center space-x-3 w-80"
          >
            <div className="flex-shrink-0 text-green-400">
              <CheckIcon />
            </div>
            <div className="flex-grow">
              <p className="font-semibold text-sm">{notification.message}</p>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes toast-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-toast-in {
          animation: toast-in 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
      `}</style>
    </>
  );
};

export default NotificationContainer;
