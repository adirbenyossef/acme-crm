/**
 * useLocalStorage Hook
 * @category: hooks
 * @purpose: Custom hook for managing localStorage with React state
 * @tags: @persistence @local-storage @custom-hook
 */

import { useState, useEffect } from 'react';
import { getFromStorage, setInStorage } from '../utils/helpers';

/**
 * Custom hook for syncing state with localStorage
 * @param {string} key - localStorage key
 * @param {any} initialValue - Initial value if key doesn't exist
 * @returns {[any, Function]} - [value, setValue] tuple
 */
export const useLocalStorage = (key, initialValue) => {
  // Get initial value from localStorage or use provided initial value
  const [storedValue, setStoredValue] = useState(() => {
    return getFromStorage(key, initialValue);
  });

  // Update localStorage when state changes
  useEffect(() => {
    setInStorage(key, storedValue);
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
};

export default useLocalStorage;
