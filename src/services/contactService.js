/**
 * Contact Service
 * @category: services
 * @purpose: Contact CRUD operations, search, and filtering
 * @tags: @contacts @crud @search @filter
 */

import { generateId, searchItems, sortBy } from '../utils/helpers';
import * as storage from './storageService';
import { STORAGE_KEYS, CONTACT_STATUS } from '../utils/constants';
import { validateContact } from '../utils/validators';

// ==================== CRUD OPERATIONS ====================

/**
 * Gets all contacts
 * @returns {Array} - Array of contacts
 */
export const getAllContacts = () => {
  return storage.getAll(STORAGE_KEYS.CONTACTS);
};

/**
 * Gets a contact by ID
 * @param {string} id - Contact ID
 * @returns {Object|null} - Contact object or null
 */
export const getContactById = (id) => {
  return storage.getById(STORAGE_KEYS.CONTACTS, id);
};

/**
 * Creates a new contact
 * @param {Object} contactData - Contact data
 * @returns {Object} - Result object with success, data, or errors
 */
export const createContact = (contactData) => {
  // Validate contact data
  const validation = validateContact(contactData);
  if (!validation.isValid) {
    return {
      success: false,
      errors: validation.errors,
    };
  }

  // Check for duplicate email
  const existingContacts = getAllContacts();
  const emailExists = existingContacts.some(
    c => c.email.toLowerCase() === contactData.email.toLowerCase()
  );

  if (emailExists) {
    return {
      success: false,
      errors: { email: 'A contact with this email already exists' },
    };
  }

  // Create contact
  const contact = {
    id: generateId(),
    firstName: contactData.firstName.trim(),
    lastName: contactData.lastName.trim(),
    email: contactData.email.trim().toLowerCase(),
    phone: contactData.phone?.trim() || '',
    companyId: contactData.companyId || null,
    title: contactData.title?.trim() || '',
    tags: contactData.tags || [],
    notes: contactData.notes?.trim() || '',
    status: contactData.status || CONTACT_STATUS.ACTIVE,
  };

  const created = storage.create(STORAGE_KEYS.CONTACTS, contact);

  return {
    success: true,
    data: created,
  };
};

/**
 * Updates an existing contact
 * @param {string} id - Contact ID
 * @param {Object} updates - Updates to apply
 * @returns {Object} - Result object with success, data, or errors
 */
export const updateContact = (id, updates) => {
  const existing = getContactById(id);
  if (!existing) {
    return {
      success: false,
      errors: { general: 'Contact not found' },
    };
  }

  // Merge updates with existing data for validation
  const updatedData = { ...existing, ...updates };
  const validation = validateContact(updatedData);
  if (!validation.isValid) {
    return {
      success: false,
      errors: validation.errors,
    };
  }

  // Check for duplicate email (excluding current contact)
  if (updates.email) {
    const allContacts = getAllContacts();
    const emailExists = allContacts.some(
      c => c.id !== id && c.email.toLowerCase() === updates.email.toLowerCase()
    );

    if (emailExists) {
      return {
        success: false,
        errors: { email: 'A contact with this email already exists' },
      };
    }
  }

  // Trim string fields
  const cleanUpdates = {};
  Object.keys(updates).forEach(key => {
    const value = updates[key];
    if (typeof value === 'string') {
      cleanUpdates[key] = value.trim();
    } else {
      cleanUpdates[key] = value;
    }
  });

  const updated = storage.update(STORAGE_KEYS.CONTACTS, id, cleanUpdates);

  return {
    success: true,
    data: updated,
  };
};

/**
 * Deletes a contact
 * @param {string} id - Contact ID
 * @returns {boolean} - True if deleted successfully
 */
export const deleteContact = (id) => {
  return storage.deleteItem(STORAGE_KEYS.CONTACTS, id);
};

/**
 * Deletes multiple contacts
 * @param {Array} ids - Array of contact IDs
 * @returns {number} - Number of contacts deleted
 */
export const deleteContacts = (ids) => {
  return storage.deleteMany(STORAGE_KEYS.CONTACTS, ids);
};

// ==================== SEARCH & FILTER ====================

/**
 * Searches contacts by query
 * @param {string} query - Search query
 * @returns {Array} - Filtered contacts
 */
export const searchContacts = (query) => {
  const contacts = getAllContacts();
  const fields = ['firstName', 'lastName', 'email', 'phone', 'title', 'tags'];
  return searchItems(contacts, query, fields);
};

/**
 * Filters contacts by criteria
 * @param {Object} criteria - Filter criteria
 * @returns {Array} - Filtered contacts
 */
export const filterContacts = (criteria) => {
  let contacts = getAllContacts();

  if (criteria.status) {
    contacts = contacts.filter(c => c.status === criteria.status);
  }

  if (criteria.companyId) {
    contacts = contacts.filter(c => c.companyId === criteria.companyId);
  }

  if (criteria.tags && criteria.tags.length > 0) {
    contacts = contacts.filter(c =>
      criteria.tags.some(tag => c.tags.includes(tag))
    );
  }

  if (criteria.query) {
    const fields = ['firstName', 'lastName', 'email', 'phone', 'title'];
    contacts = searchItems(contacts, criteria.query, fields);
  }

  // Sort
  if (criteria.sortBy) {
    const [field, order] = criteria.sortBy.split('_');
    if (field === 'name') {
      contacts = sortBy(contacts, 'lastName', order);
    } else if (field === 'date') {
      contacts = sortBy(contacts, 'createdAt', order === 'asc' ? 'desc' : 'asc');
    }
  }

  return contacts;
};

/**
 * Gets contacts by company ID
 * @param {string} companyId - Company ID
 * @returns {Array} - Contacts at company
 */
export const getContactsByCompany = (companyId) => {
  return getAllContacts().filter(c => c.companyId === companyId);
};

/**
 * Gets contacts by tag
 * @param {string} tag - Tag name
 * @returns {Array} - Contacts with tag
 */
export const getContactsByTag = (tag) => {
  return getAllContacts().filter(c => c.tags.includes(tag));
};

/**
 * Gets active contacts
 * @returns {Array} - Active contacts
 */
export const getActiveContacts = () => {
  return getAllContacts().filter(c => c.status === CONTACT_STATUS.ACTIVE);
};

// ==================== STATISTICS ====================

/**
 * Gets contact statistics
 * @returns {Object} - Statistics object
 */
export const getContactStats = () => {
  const contacts = getAllContacts();

  return {
    total: contacts.length,
    active: contacts.filter(c => c.status === CONTACT_STATUS.ACTIVE).length,
    inactive: contacts.filter(c => c.status === CONTACT_STATUS.INACTIVE).length,
    withCompany: contacts.filter(c => c.companyId).length,
    withoutCompany: contacts.filter(c => !c.companyId).length,
  };
};

/**
 * Gets recently added contacts
 * @param {number} limit - Number of contacts to return
 * @returns {Array} - Recently added contacts
 */
export const getRecentContacts = (limit = 5) => {
  const contacts = getAllContacts();
  return sortBy(contacts, 'createdAt', 'desc').slice(0, limit);
};

/**
 * Gets recently updated contacts
 * @param {number} limit - Number of contacts to return
 * @returns {Array} - Recently updated contacts
 */
export const getRecentlyUpdatedContacts = (limit = 5) => {
  const contacts = getAllContacts();
  return sortBy(contacts, 'updatedAt', 'desc').slice(0, limit);
};

// ==================== BULK OPERATIONS ====================

/**
 * Bulk imports contacts
 * @param {Array} contacts - Array of contact objects
 * @returns {Object} - Result with imported count and errors
 */
export const bulkImportContacts = (contacts) => {
  const results = {
    imported: 0,
    skipped: 0,
    errors: [],
  };

  const existingEmails = new Set(
    getAllContacts().map(c => c.email.toLowerCase())
  );

  const validContacts = [];

  contacts.forEach((contact, index) => {
    const validation = validateContact(contact);
    if (!validation.isValid) {
      results.errors.push({
        index,
        email: contact.email,
        errors: validation.errors,
      });
      results.skipped++;
      return;
    }

    // Check for duplicate email
    if (existingEmails.has(contact.email.toLowerCase())) {
      results.errors.push({
        index,
        email: contact.email,
        errors: { email: 'Email already exists' },
      });
      results.skipped++;
      return;
    }

    validContacts.push({
      id: generateId(),
      ...contact,
      status: contact.status || CONTACT_STATUS.ACTIVE,
      tags: contact.tags || [],
    });

    existingEmails.add(contact.email.toLowerCase());
  });

  if (validContacts.length > 0) {
    storage.bulkCreate(STORAGE_KEYS.CONTACTS, validContacts);
    results.imported = validContacts.length;
  }

  return results;
};

/**
 * Updates tags for multiple contacts
 * @param {Array} contactIds - Array of contact IDs
 * @param {Array} tags - Tags to add
 * @returns {number} - Number of contacts updated
 */
export const bulkUpdateTags = (contactIds, tags) => {
  const updates = contactIds.map(id => {
    const contact = getContactById(id);
    if (!contact) return null;

    return {
      id,
      tags: [...new Set([...contact.tags, ...tags])],
    };
  }).filter(Boolean);

  storage.bulkUpdate(STORAGE_KEYS.CONTACTS, updates);
  return updates.length;
};

// ==================== EXPORT ====================

export default {
  getAllContacts,
  getContactById,
  createContact,
  updateContact,
  deleteContact,
  deleteContacts,
  searchContacts,
  filterContacts,
  getContactsByCompany,
  getContactsByTag,
  getActiveContacts,
  getContactStats,
  getRecentContacts,
  getRecentlyUpdatedContacts,
  bulkImportContacts,
  bulkUpdateTags,
};
