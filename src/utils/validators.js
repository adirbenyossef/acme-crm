/**
 * Validation Utilities
 * @category: utilities
 * @purpose: Form validation and input validation functions
 * @tags: @validation @forms @rules
 */

import { VALIDATION_RULES } from './constants';

// ==================== EMAIL VALIDATION ====================
/**
 * Validates email address format
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if email is valid
 */
export const isValidEmail = (email) => {
  if (!email || typeof email !== 'string') return false;
  return VALIDATION_RULES.EMAIL_REGEX.test(email.trim());
};

// ==================== PHONE VALIDATION ====================
/**
 * Validates phone number format (allows various formats)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - True if phone is valid
 */
export const isValidPhone = (phone) => {
  if (!phone || typeof phone !== 'string') return false;
  const cleaned = phone.trim();
  return cleaned.length >= 10 && VALIDATION_RULES.PHONE_REGEX.test(cleaned);
};

// ==================== URL VALIDATION ====================
/**
 * Validates URL format
 * @param {string} url - URL to validate
 * @returns {boolean} - True if URL is valid
 */
export const isValidUrl = (url) => {
  if (!url || typeof url !== 'string') return false;
  return VALIDATION_RULES.URL_REGEX.test(url.trim());
};

// ==================== NAME VALIDATION ====================
/**
 * Validates name (first name, last name, company name, etc.)
 * @param {string} name - Name to validate
 * @param {number} minLength - Minimum length (default: 2)
 * @param {number} maxLength - Maximum length (default: 100)
 * @returns {boolean} - True if name is valid
 */
export const isValidName = (
  name,
  minLength = VALIDATION_RULES.MIN_NAME_LENGTH,
  maxLength = VALIDATION_RULES.MAX_NAME_LENGTH
) => {
  if (!name || typeof name !== 'string') return false;
  const trimmed = name.trim();
  return trimmed.length >= minLength && trimmed.length <= maxLength;
};

// ==================== REQUIRED FIELD VALIDATION ====================
/**
 * Checks if a required field has a value
 * @param {any} value - Value to check
 * @returns {boolean} - True if value exists and is not empty
 */
export const isRequired = (value) => {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === 'object') return Object.keys(value).length > 0;
  return true;
};

// ==================== NUMBER VALIDATION ====================
/**
 * Validates if value is a positive number
 * @param {any} value - Value to validate
 * @returns {boolean} - True if value is a positive number
 */
export const isPositiveNumber = (value) => {
  const num = Number(value);
  return !isNaN(num) && num >= 0;
};

/**
 * Validates if value is within a range
 * @param {number} value - Value to validate
 * @param {number} min - Minimum value (inclusive)
 * @param {number} max - Maximum value (inclusive)
 * @returns {boolean} - True if value is within range
 */
export const isInRange = (value, min, max) => {
  const num = Number(value);
  return !isNaN(num) && num >= min && num <= max;
};

// ==================== DATE VALIDATION ====================
/**
 * Validates if a date string is a valid date
 * @param {string} dateString - Date string to validate
 * @returns {boolean} - True if date is valid
 */
export const isValidDate = (dateString) => {
  if (!dateString) return false;
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date);
};

/**
 * Checks if a date is in the future
 * @param {string|Date} date - Date to check
 * @returns {boolean} - True if date is in the future
 */
export const isFutureDate = (date) => {
  const inputDate = new Date(date);
  const now = new Date();
  return inputDate > now;
};

/**
 * Checks if a date is in the past
 * @param {string|Date} date - Date to check
 * @returns {boolean} - True if date is in the past
 */
export const isPastDate = (date) => {
  const inputDate = new Date(date);
  const now = new Date();
  return inputDate < now;
};

// ==================== TEXT LENGTH VALIDATION ====================
/**
 * Validates text length
 * @param {string} text - Text to validate
 * @param {number} maxLength - Maximum allowed length
 * @returns {boolean} - True if text length is within limit
 */
export const isValidTextLength = (text, maxLength) => {
  if (!text) return true; // Empty text is valid
  return text.length <= maxLength;
};

// ==================== CONTACT VALIDATION ====================
/**
 * Validates contact form data
 * @param {Object} contact - Contact data object
 * @returns {Object} - Object with isValid boolean and errors object
 */
export const validateContact = (contact) => {
  const errors = {};

  // First name is required
  if (!isRequired(contact.firstName)) {
    errors.firstName = 'First name is required';
  } else if (!isValidName(contact.firstName)) {
    errors.firstName = 'First name must be between 2 and 100 characters';
  }

  // Last name is required
  if (!isRequired(contact.lastName)) {
    errors.lastName = 'Last name is required';
  } else if (!isValidName(contact.lastName)) {
    errors.lastName = 'Last name must be between 2 and 100 characters';
  }

  // Email is required and must be valid
  if (!isRequired(contact.email)) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(contact.email)) {
    errors.email = 'Please enter a valid email address';
  }

  // Phone is optional but must be valid if provided
  if (contact.phone && !isValidPhone(contact.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }

  // Notes length validation
  if (contact.notes && !isValidTextLength(contact.notes, VALIDATION_RULES.MAX_NOTES_LENGTH)) {
    errors.notes = `Notes must not exceed ${VALIDATION_RULES.MAX_NOTES_LENGTH} characters`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// ==================== COMPANY VALIDATION ====================
/**
 * Validates company form data
 * @param {Object} company - Company data object
 * @returns {Object} - Object with isValid boolean and errors object
 */
export const validateCompany = (company) => {
  const errors = {};

  // Company name is required
  if (!isRequired(company.name)) {
    errors.name = 'Company name is required';
  } else if (!isValidName(company.name, 2, 200)) {
    errors.name = 'Company name must be between 2 and 200 characters';
  }

  // Website is optional but must be valid if provided
  if (company.website && !isValidUrl(company.website)) {
    errors.website = 'Please enter a valid website URL';
  }

  // Phone is optional but must be valid if provided
  if (company.phone && !isValidPhone(company.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }

  // Employees must be a positive number if provided
  if (company.employees && !isPositiveNumber(company.employees)) {
    errors.employees = 'Number of employees must be a positive number';
  }

  // Revenue must be a positive number if provided
  if (company.revenue && !isPositiveNumber(company.revenue)) {
    errors.revenue = 'Revenue must be a positive number';
  }

  // Notes length validation
  if (company.notes && !isValidTextLength(company.notes, VALIDATION_RULES.MAX_NOTES_LENGTH)) {
    errors.notes = `Notes must not exceed ${VALIDATION_RULES.MAX_NOTES_LENGTH} characters`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// ==================== DEAL VALIDATION ====================
/**
 * Validates deal form data
 * @param {Object} deal - Deal data object
 * @returns {Object} - Object with isValid boolean and errors object
 */
export const validateDeal = (deal) => {
  const errors = {};

  // Title is required
  if (!isRequired(deal.title)) {
    errors.title = 'Deal title is required';
  } else if (!isValidName(deal.title, 2, 200)) {
    errors.title = 'Deal title must be between 2 and 200 characters';
  }

  // Value must be a positive number
  if (!isRequired(deal.value)) {
    errors.value = 'Deal value is required';
  } else if (!isPositiveNumber(deal.value)) {
    errors.value = 'Deal value must be a positive number';
  }

  // Stage is required
  if (!isRequired(deal.stage)) {
    errors.stage = 'Deal stage is required';
  }

  // Contact is required
  if (!isRequired(deal.contactId)) {
    errors.contactId = 'Associated contact is required';
  }

  // Probability must be between 0 and 100
  if (deal.probability !== undefined && !isInRange(deal.probability, 0, 100)) {
    errors.probability = 'Probability must be between 0 and 100';
  }

  // Expected close date must be a valid date
  if (deal.expectedCloseDate && !isValidDate(deal.expectedCloseDate)) {
    errors.expectedCloseDate = 'Please enter a valid date';
  }

  // Notes length validation
  if (deal.notes && !isValidTextLength(deal.notes, VALIDATION_RULES.MAX_NOTES_LENGTH)) {
    errors.notes = `Notes must not exceed ${VALIDATION_RULES.MAX_NOTES_LENGTH} characters`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// ==================== TASK VALIDATION ====================
/**
 * Validates task form data
 * @param {Object} task - Task data object
 * @returns {Object} - Object with isValid boolean and errors object
 */
export const validateTask = (task) => {
  const errors = {};

  // Title is required
  if (!isRequired(task.title)) {
    errors.title = 'Task title is required';
  } else if (!isValidName(task.title, 2, 200)) {
    errors.title = 'Task title must be between 2 and 200 characters';
  }

  // Priority is required
  if (!isRequired(task.priority)) {
    errors.priority = 'Priority is required';
  }

  // Due date must be a valid date if provided
  if (task.dueDate && !isValidDate(task.dueDate)) {
    errors.dueDate = 'Please enter a valid date';
  }

  // Description length validation
  if (task.description && !isValidTextLength(task.description, VALIDATION_RULES.MAX_DESCRIPTION_LENGTH)) {
    errors.description = `Description must not exceed ${VALIDATION_RULES.MAX_DESCRIPTION_LENGTH} characters`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// ==================== GENERIC VALIDATION ====================
/**
 * Validates multiple fields at once
 * @param {Object} data - Data object to validate
 * @param {Object} rules - Validation rules object
 * @returns {Object} - Object with isValid boolean and errors object
 */
export const validateFields = (data, rules) => {
  const errors = {};

  Object.keys(rules).forEach((field) => {
    const rule = rules[field];
    const value = data[field];

    if (rule.required && !isRequired(value)) {
      errors[field] = rule.message || `${field} is required`;
    } else if (rule.email && value && !isValidEmail(value)) {
      errors[field] = rule.message || 'Invalid email address';
    } else if (rule.phone && value && !isValidPhone(value)) {
      errors[field] = rule.message || 'Invalid phone number';
    } else if (rule.url && value && !isValidUrl(value)) {
      errors[field] = rule.message || 'Invalid URL';
    } else if (rule.minLength && value && value.length < rule.minLength) {
      errors[field] = rule.message || `Minimum length is ${rule.minLength}`;
    } else if (rule.maxLength && value && value.length > rule.maxLength) {
      errors[field] = rule.message || `Maximum length is ${rule.maxLength}`;
    } else if (rule.min && value && Number(value) < rule.min) {
      errors[field] = rule.message || `Minimum value is ${rule.min}`;
    } else if (rule.max && value && Number(value) > rule.max) {
      errors[field] = rule.message || `Maximum value is ${rule.max}`;
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
