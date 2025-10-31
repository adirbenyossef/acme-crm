/**
 * useNotification Hook
 * @category: hooks
 * @purpose: Hook to access notification context
 * @tags: @notification-access @context-hook @custom-hook
 */

import { useContext } from 'react';
import { NotificationContext } from '../contexts/NotificationContext';

/**
 * Custom hook to access notification context
 * @returns {Object} - Notification context value with showNotification function
 */
export const useNotification = () => {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }

  return context;
};

export default useNotification;
