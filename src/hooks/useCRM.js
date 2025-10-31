/**
 * useCRM Hook
 * @category: hooks
 * @purpose: Hook to access CRM context and state
 * @tags: @crm-data-access @context-hook @custom-hook
 */

import { useContext } from 'react';
import { CRMContext } from '../contexts/CRMContext';

/**
 * Custom hook to access CRM context
 * @returns {Object} - CRM context value
 */
export const useCRM = () => {
  const context = useContext(CRMContext);

  if (!context) {
    throw new Error('useCRM must be used within a CRMProvider');
  }

  return context;
};

export default useCRM;
