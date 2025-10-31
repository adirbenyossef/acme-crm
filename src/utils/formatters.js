/**
 * Formatting Utilities
 * @category: utilities
 * @purpose: Format dates, currency, numbers, and display text
 * @tags: @formatting @dates @currency @display
 */

import { format, formatDistanceToNow, parseISO, isValid } from 'date-fns';
import { DATE_FORMATS, CURRENCIES, DEFAULT_CURRENCY } from './constants';

// ==================== DATE FORMATTING ====================
/**
 * Formats a date to display format (e.g., "Jan 15, 2024")
 * @param {string|Date} date - Date to format
 * @param {string} formatString - Optional custom format string
 * @returns {string} - Formatted date string
 */
export const formatDate = (date, formatString = DATE_FORMATS.DISPLAY) => {
  if (!date) return '';

  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    if (!isValid(dateObj)) return '';
    return format(dateObj, formatString);
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};

/**
 * Formats a date with time (e.g., "Jan 15, 2024 3:30 PM")
 * @param {string|Date} date - Date to format
 * @returns {string} - Formatted date and time string
 */
export const formatDateTime = (date) => {
  return formatDate(date, DATE_FORMATS.DISPLAY_WITH_TIME);
};

/**
 * Formats a date for input fields (e.g., "2024-01-15")
 * @param {string|Date} date - Date to format
 * @returns {string} - Formatted date string for input
 */
export const formatDateForInput = (date) => {
  return formatDate(date, DATE_FORMATS.INPUT);
};

/**
 * Formats a date as relative time (e.g., "2 hours ago", "3 days ago")
 * @param {string|Date} date - Date to format
 * @returns {string} - Relative time string
 */
export const formatRelativeTime = (date) => {
  if (!date) return '';

  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    if (!isValid(dateObj)) return '';
    return formatDistanceToNow(dateObj, { addSuffix: true });
  } catch (error) {
    console.error('Error formatting relative time:', error);
    return '';
  }
};

// ==================== CURRENCY FORMATTING ====================
/**
 * Formats a number as currency (e.g., "$1,234.56")
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code (default: USD)
 * @returns {string} - Formatted currency string
 */
export const formatCurrency = (amount, currency = DEFAULT_CURRENCY) => {
  if (amount === null || amount === undefined) return '';

  const numAmount = Number(amount);
  if (isNaN(numAmount)) return '';

  const symbol = CURRENCIES[currency] || CURRENCIES[DEFAULT_CURRENCY];
  const formatted = numAmount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return `${symbol}${formatted}`;
};

/**
 * Formats a number as compact currency (e.g., "$1.2K", "$3.5M")
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code (default: USD)
 * @returns {string} - Formatted compact currency string
 */
export const formatCompactCurrency = (amount, currency = DEFAULT_CURRENCY) => {
  if (amount === null || amount === undefined) return '';

  const numAmount = Number(amount);
  if (isNaN(numAmount)) return '';

  const symbol = CURRENCIES[currency] || CURRENCIES[DEFAULT_CURRENCY];

  if (numAmount >= 1000000) {
    return `${symbol}${(numAmount / 1000000).toFixed(1)}M`;
  } else if (numAmount >= 1000) {
    return `${symbol}${(numAmount / 1000).toFixed(1)}K`;
  }

  return formatCurrency(numAmount, currency);
};

// ==================== NUMBER FORMATTING ====================
/**
 * Formats a number with thousands separators (e.g., "1,234,567")
 * @param {number} num - Number to format
 * @returns {string} - Formatted number string
 */
export const formatNumber = (num) => {
  if (num === null || num === undefined) return '';

  const numValue = Number(num);
  if (isNaN(numValue)) return '';

  return numValue.toLocaleString('en-US');
};

/**
 * Formats a number as a percentage (e.g., "75%", "99.5%")
 * @param {number} num - Number to format (0-100)
 * @param {number} decimals - Number of decimal places (default: 0)
 * @returns {string} - Formatted percentage string
 */
export const formatPercentage = (num, decimals = 0) => {
  if (num === null || num === undefined) return '';

  const numValue = Number(num);
  if (isNaN(numValue)) return '';

  return `${numValue.toFixed(decimals)}%`;
};

// ==================== TEXT FORMATTING ====================
/**
 * Capitalizes the first letter of a string
 * @param {string} str - String to capitalize
 * @returns {string} - Capitalized string
 */
export const capitalize = (str) => {
  if (!str || typeof str !== 'string') return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Converts a string to title case (e.g., "hello world" -> "Hello World")
 * @param {string} str - String to convert
 * @returns {string} - Title case string
 */
export const toTitleCase = (str) => {
  if (!str || typeof str !== 'string') return '';
  return str
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/**
 * Truncates a string to a maximum length with ellipsis
 * @param {string} str - String to truncate
 * @param {number} maxLength - Maximum length (default: 50)
 * @returns {string} - Truncated string
 */
export const truncate = (str, maxLength = 50) => {
  if (!str || typeof str !== 'string') return '';
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3) + '...';
};

/**
 * Formats a full name from first and last name
 * @param {string} firstName - First name
 * @param {string} lastName - Last name
 * @returns {string} - Full name
 */
export const formatFullName = (firstName, lastName) => {
  const first = firstName?.trim() || '';
  const last = lastName?.trim() || '';
  return [first, last].filter(Boolean).join(' ');
};

/**
 * Gets initials from a name (e.g., "John Doe" -> "JD")
 * @param {string} name - Name to get initials from
 * @returns {string} - Initials (max 2 characters)
 */
export const getInitials = (name) => {
  if (!name || typeof name !== 'string') return '';

  const parts = name.trim().split(' ');
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();

  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

// ==================== PHONE FORMATTING ====================
/**
 * Formats a phone number (e.g., "1234567890" -> "(123) 456-7890")
 * @param {string} phone - Phone number to format
 * @returns {string} - Formatted phone number
 */
export const formatPhoneNumber = (phone) => {
  if (!phone) return '';

  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, '');

  // Format based on length
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  } else if (cleaned.length === 11 && cleaned.startsWith('1')) {
    return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  }

  // Return original if format is unrecognized
  return phone;
};

// ==================== ADDRESS FORMATTING ====================
/**
 * Formats a complete address
 * @param {Object} address - Address components
 * @returns {string} - Formatted address string
 */
export const formatAddress = ({ address, city, state, zipCode, country }) => {
  const parts = [
    address,
    [city, state].filter(Boolean).join(', '),
    zipCode,
    country,
  ].filter(Boolean);

  return parts.join(', ');
};

// ==================== FILE SIZE FORMATTING ====================
/**
 * Formats file size in bytes to human-readable format
 * @param {number} bytes - File size in bytes
 * @returns {string} - Formatted file size (e.g., "1.5 MB")
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

// ==================== SLUG FORMATTING ====================
/**
 * Converts a string to a URL-friendly slug
 * @param {string} str - String to convert
 * @returns {string} - URL-friendly slug
 */
export const slugify = (str) => {
  if (!str || typeof str !== 'string') return '';

  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

// ==================== ENTITY TYPE FORMATTING ====================
/**
 * Formats entity type for display (e.g., "contact" -> "Contact")
 * @param {string} entityType - Entity type
 * @returns {string} - Formatted entity type
 */
export const formatEntityType = (entityType) => {
  if (!entityType) return '';
  return capitalize(entityType.replace('_', ' '));
};

// ==================== ACTIVITY DESCRIPTION ====================
/**
 * Formats activity description with entity name
 * @param {string} activityType - Type of activity
 * @param {string} entityName - Name of the entity
 * @returns {string} - Formatted activity description
 */
export const formatActivityDescription = (activityType, entityName) => {
  const action = activityType.replace(/_/g, ' ').toLowerCase();
  return `${capitalize(action)}: ${entityName}`;
};

// ==================== DEAL STAGE FORMATTING ====================
/**
 * Formats deal stage for display (e.g., "closed_won" -> "Closed Won")
 * @param {string} stage - Deal stage
 * @returns {string} - Formatted stage name
 */
export const formatDealStage = (stage) => {
  if (!stage) return '';
  return stage
    .split('_')
    .map(word => capitalize(word))
    .join(' ');
};

// ==================== ARRAY FORMATTING ====================
/**
 * Formats an array into a comma-separated string
 * @param {Array} arr - Array to format
 * @param {string} separator - Separator (default: ", ")
 * @returns {string} - Formatted string
 */
export const formatList = (arr, separator = ', ') => {
  if (!Array.isArray(arr)) return '';
  return arr.filter(Boolean).join(separator);
};

/**
 * Formats an array with "and" for the last item
 * @param {Array} arr - Array to format
 * @returns {string} - Formatted string (e.g., "A, B, and C")
 */
export const formatListWithAnd = (arr) => {
  if (!Array.isArray(arr) || arr.length === 0) return '';
  if (arr.length === 1) return arr[0];
  if (arr.length === 2) return `${arr[0]} and ${arr[1]}`;

  const allButLast = arr.slice(0, -1).join(', ');
  const last = arr[arr.length - 1];
  return `${allButLast}, and ${last}`;
};

// ==================== EMPTY VALUE FORMATTING ====================
/**
 * Returns a placeholder for empty values
 * @param {any} value - Value to check
 * @param {string} placeholder - Placeholder text (default: "—")
 * @returns {string} - Value or placeholder
 */
export const formatEmptyValue = (value, placeholder = '—') => {
  if (value === null || value === undefined || value === '') {
    return placeholder;
  }
  return value;
};
