/**
 * Helper Utilities
 * @category: utilities
 * @purpose: General helper functions and utilities
 * @tags: @helpers @utilities @general
 */

import { v4 as uuidv4 } from 'uuid';

// ==================== ID GENERATION ====================
/**
 * Generates a unique UUID
 * @returns {string} - Unique identifier
 */
export const generateId = () => {
  return uuidv4();
};

// ==================== DEBOUNCE ====================
/**
 * Debounces a function call
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} - Debounced function
 */
export const debounce = (func, delay = 300) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// ==================== THROTTLE ====================
/**
 * Throttles a function call
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} - Throttled function
 */
export const throttle = (func, limit = 300) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// ==================== DEEP CLONE ====================
/**
 * Creates a deep clone of an object
 * @param {Object} obj - Object to clone
 * @returns {Object} - Cloned object
 */
export const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime());
  if (obj instanceof Array) return obj.map(item => deepClone(item));

  const clonedObj = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      clonedObj[key] = deepClone(obj[key]);
    }
  }
  return clonedObj;
};

// ==================== OBJECT COMPARISON ====================
/**
 * Deep comparison of two objects
 * @param {Object} obj1 - First object
 * @param {Object} obj2 - Second object
 * @returns {boolean} - True if objects are equal
 */
export const deepEqual = (obj1, obj2) => {
  if (obj1 === obj2) return true;

  if (obj1 == null || obj2 == null) return false;
  if (typeof obj1 !== 'object' || typeof obj2 !== 'object') return false;

  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) return false;

  for (const key of keys1) {
    if (!keys2.includes(key) || !deepEqual(obj1[key], obj2[key])) {
      return false;
    }
  }

  return true;
};

// ==================== ARRAY UTILITIES ====================
/**
 * Removes duplicates from an array
 * @param {Array} arr - Array with potential duplicates
 * @returns {Array} - Array without duplicates
 */
export const removeDuplicates = (arr) => {
  return [...new Set(arr)];
};

/**
 * Groups an array of objects by a key
 * @param {Array} arr - Array to group
 * @param {string} key - Key to group by
 * @returns {Object} - Grouped object
 */
export const groupBy = (arr, key) => {
  return arr.reduce((result, item) => {
    const groupKey = item[key];
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
    return result;
  }, {});
};

/**
 * Sorts an array of objects by a key
 * @param {Array} arr - Array to sort
 * @param {string} key - Key to sort by
 * @param {string} order - Sort order ('asc' or 'desc')
 * @returns {Array} - Sorted array
 */
export const sortBy = (arr, key, order = 'asc') => {
  return [...arr].sort((a, b) => {
    const aVal = a[key];
    const bVal = b[key];

    if (aVal === bVal) return 0;

    let comparison = 0;
    if (typeof aVal === 'string' && typeof bVal === 'string') {
      comparison = aVal.localeCompare(bVal);
    } else {
      comparison = aVal < bVal ? -1 : 1;
    }

    return order === 'asc' ? comparison : -comparison;
  });
};

/**
 * Chunks an array into smaller arrays
 * @param {Array} arr - Array to chunk
 * @param {number} size - Chunk size
 * @returns {Array} - Array of chunks
 */
export const chunk = (arr, size) => {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
};

// ==================== STRING UTILITIES ====================
/**
 * Checks if a string contains a search term (case-insensitive)
 * @param {string} str - String to search in
 * @param {string} searchTerm - Term to search for
 * @returns {boolean} - True if string contains search term
 */
export const containsIgnoreCase = (str, searchTerm) => {
  if (!str || !searchTerm) return false;
  return str.toLowerCase().includes(searchTerm.toLowerCase());
};

/**
 * Highlights search term in a string
 * @param {string} text - Text to highlight in
 * @param {string} searchTerm - Term to highlight
 * @returns {string} - Text with highlighted term (wrapped in <mark>)
 */
export const highlightText = (text, searchTerm) => {
  if (!text || !searchTerm) return text;

  const regex = new RegExp(`(${searchTerm})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
};

// ==================== LOCAL STORAGE UTILITIES ====================
/**
 * Safely gets an item from localStorage
 * @param {string} key - Storage key
 * @param {any} defaultValue - Default value if key doesn't exist
 * @returns {any} - Parsed value from storage or default value
 */
export const getFromStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return defaultValue;
  }
};

/**
 * Safely sets an item in localStorage
 * @param {string} key - Storage key
 * @param {any} value - Value to store
 * @returns {boolean} - True if successful
 */
export const setInStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error writing to localStorage (${key}):`, error);
    return false;
  }
};

/**
 * Removes an item from localStorage
 * @param {string} key - Storage key
 * @returns {boolean} - True if successful
 */
export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing from localStorage (${key}):`, error);
    return false;
  }
};

/**
 * Clears all items from localStorage
 * @returns {boolean} - True if successful
 */
export const clearStorage = () => {
  try {
    localStorage.clear();
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
};

// ==================== COLOR UTILITIES ====================
/**
 * Generates a random color from a predefined palette
 * @returns {string} - Random color name
 */
export const getRandomColor = () => {
  const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info'];
  return colors[Math.floor(Math.random() * colors.length)];
};

/**
 * Gets a consistent color based on a string (for avatars, tags, etc.)
 * @param {string} str - String to generate color from
 * @returns {string} - Color name
 */
export const getColorFromString = (str) => {
  if (!str) return 'secondary';

  const colors = ['primary', 'success', 'info', 'warning', 'danger', 'secondary'];
  let hash = 0;

  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }

  const index = Math.abs(hash) % colors.length;
  return colors[index];
};

// ==================== PAGINATION UTILITIES ====================
/**
 * Paginates an array
 * @param {Array} items - Items to paginate
 * @param {number} page - Current page (1-indexed)
 * @param {number} pageSize - Items per page
 * @returns {Object} - Pagination object with items and metadata
 */
export const paginate = (items, page = 1, pageSize = 20) => {
  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const currentPage = Math.max(1, Math.min(page, totalPages));
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  return {
    items: items.slice(startIndex, endIndex),
    currentPage,
    pageSize,
    totalItems,
    totalPages,
    hasNext: currentPage < totalPages,
    hasPrev: currentPage > 1,
  };
};

// ==================== DATE UTILITIES ====================
/**
 * Checks if a date is today
 * @param {Date|string} date - Date to check
 * @returns {boolean} - True if date is today
 */
export const isToday = (date) => {
  const today = new Date();
  const checkDate = new Date(date);

  return (
    checkDate.getDate() === today.getDate() &&
    checkDate.getMonth() === today.getMonth() &&
    checkDate.getFullYear() === today.getFullYear()
  );
};

/**
 * Checks if a date is overdue
 * @param {Date|string} dueDate - Due date to check
 * @returns {boolean} - True if date is overdue
 */
export const isOverdue = (dueDate) => {
  if (!dueDate) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);
  return due < today;
};

/**
 * Gets the start and end of a date range
 * @param {string} range - Range type ('today', 'week', 'month', 'year')
 * @returns {Object} - Object with start and end dates
 */
export const getDateRange = (range) => {
  const now = new Date();
  const start = new Date(now);
  const end = new Date(now);

  switch (range) {
    case 'today':
      start.setHours(0, 0, 0, 0);
      end.setHours(23, 59, 59, 999);
      break;
    case 'week':
      start.setDate(now.getDate() - now.getDay());
      start.setHours(0, 0, 0, 0);
      end.setDate(start.getDate() + 6);
      end.setHours(23, 59, 59, 999);
      break;
    case 'month':
      start.setDate(1);
      start.setHours(0, 0, 0, 0);
      end.setMonth(end.getMonth() + 1);
      end.setDate(0);
      end.setHours(23, 59, 59, 999);
      break;
    case 'year':
      start.setMonth(0);
      start.setDate(1);
      start.setHours(0, 0, 0, 0);
      end.setMonth(11);
      end.setDate(31);
      end.setHours(23, 59, 59, 999);
      break;
    default:
      return { start: now, end: now };
  }

  return { start, end };
};

// ==================== SEARCH/FILTER UTILITIES ====================
/**
 * Searches objects by multiple fields
 * @param {Array} items - Items to search
 * @param {string} query - Search query
 * @param {Array} fields - Fields to search in
 * @returns {Array} - Filtered items
 */
export const searchItems = (items, query, fields) => {
  if (!query || !query.trim()) return items;

  const searchTerm = query.toLowerCase().trim();

  return items.filter(item => {
    return fields.some(field => {
      const value = getNestedValue(item, field);
      if (!value) return false;

      if (Array.isArray(value)) {
        return value.some(v => String(v).toLowerCase().includes(searchTerm));
      }

      return String(value).toLowerCase().includes(searchTerm);
    });
  });
};

/**
 * Gets a nested value from an object using dot notation
 * @param {Object} obj - Object to get value from
 * @param {string} path - Path to value (e.g., "user.name")
 * @returns {any} - Value at path
 */
export const getNestedValue = (obj, path) => {
  return path.split('.').reduce((current, key) => current?.[key], obj);
};

/**
 * Sets a nested value in an object using dot notation
 * @param {Object} obj - Object to set value in
 * @param {string} path - Path to value (e.g., "user.name")
 * @param {any} value - Value to set
 * @returns {Object} - Updated object
 */
export const setNestedValue = (obj, path, value) => {
  const keys = path.split('.');
  const lastKey = keys.pop();
  const target = keys.reduce((current, key) => {
    if (!current[key]) current[key] = {};
    return current[key];
  }, obj);
  target[lastKey] = value;
  return obj;
};

// ==================== DOWNLOAD UTILITIES ====================
/**
 * Triggers a download of data as a file
 * @param {string} data - Data to download
 * @param {string} filename - Filename for download
 * @param {string} mimeType - MIME type (default: 'text/plain')
 */
export const downloadFile = (data, filename, mimeType = 'text/plain') => {
  const blob = new Blob([data], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// ==================== RANDOM UTILITIES ====================
/**
 * Generates a random number between min and max
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} - Random number
 */
export const randomNumber = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Gets a random item from an array
 * @param {Array} arr - Array to pick from
 * @returns {any} - Random item
 */
export const randomItem = (arr) => {
  return arr[Math.floor(Math.random() * arr.length)];
};

// ==================== WAIT/DELAY UTILITIES ====================
/**
 * Creates a promise that resolves after a delay
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise} - Promise that resolves after delay
 */
export const wait = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// ==================== OBJECT UTILITIES ====================
/**
 * Picks specific keys from an object
 * @param {Object} obj - Source object
 * @param {Array} keys - Keys to pick
 * @returns {Object} - New object with picked keys
 */
export const pick = (obj, keys) => {
  return keys.reduce((result, key) => {
    if (obj.hasOwnProperty(key)) {
      result[key] = obj[key];
    }
    return result;
  }, {});
};

/**
 * Omits specific keys from an object
 * @param {Object} obj - Source object
 * @param {Array} keys - Keys to omit
 * @returns {Object} - New object without omitted keys
 */
export const omit = (obj, keys) => {
  const result = { ...obj };
  keys.forEach(key => delete result[key]);
  return result;
};

/**
 * Checks if an object is empty
 * @param {Object} obj - Object to check
 * @returns {boolean} - True if object is empty
 */
export const isEmpty = (obj) => {
  if (obj == null) return true;
  if (Array.isArray(obj) || typeof obj === 'string') return obj.length === 0;
  return Object.keys(obj).length === 0;
};
