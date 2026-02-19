/**
 * devOS Notification Center
 * Toast notifications system
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { useOSStore } from './store';
import type { OSNotification } from '@/types';

export const NotificationCenter: React.FC = () => {
  const { notifications, removeNotification } = useOSStore();

  return (
    <div className="fixed top-10 right-4 z-[900] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence mode="popLayout">
        {notifications.map((notification) => (
          <NotificationToast
            key={notification.id}
            notification={notification}
            onClose={() => removeNotification(notification.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

interface NotificationToastProps {
  notification: OSNotification;
  onClose: () => void;
}

const NotificationToast: React.FC<NotificationToastProps> = ({
  notification,
  onClose,
}) => {
  const getIcon = (type: OSNotification['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-emerald-400" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-400" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-rose-400" />;
      case 'info':
      default:
        return <Info className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <motion.div
      className="pointer-events-auto w-[320px] overflow-hidden"
      style={{
        background: 'rgba(17, 20, 26, 0.95)',
        backdropFilter: 'blur(20px) saturate(180%)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '12px',
        boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
      }}
      initial={{ opacity: 0, x: 50, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 50, scale: 0.96 }}
      transition={{ duration: 0.2, ease: [0.22, 0.61, 0.35, 1] }}
      layout
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 mt-0.5">
            {getIcon(notification.type)}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-medium text-[#F2F4F8]">
              {notification.title}
            </h4>
            <p className="text-xs text-[#A6AEBC] mt-1">
              {notification.message}
            </p>
            
            {/* Actions */}
            {notification.actions && notification.actions.length > 0 && (
              <div className="flex gap-2 mt-3">
                {notification.actions.map((action, index) => (
                  <button
                    key={index}
                    className="px-3 py-1.5 text-xs font-medium bg-[#7B6CFF] text-white rounded-md hover:bg-[#6b5cef] transition-colors"
                    onClick={() => {
                      action.action();
                      onClose();
                    }}
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            className="flex-shrink-0 p-1 rounded hover:bg-white/10 transition-colors"
            onClick={onClose}
          >
            <X className="w-4 h-4 text-[#64748b]" />
          </button>
        </div>
      </div>

      {/* Progress bar for auto-dismiss */}
      {notification.duration && notification.duration > 0 && (
        <motion.div
          className="h-0.5 bg-[#7B6CFF]"
          initial={{ width: '100%' }}
          animate={{ width: '0%' }}
          transition={{ duration: notification.duration / 1000, ease: 'linear' }}
        />
      )}
    </motion.div>
  );
};
