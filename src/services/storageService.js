/**
 * Storage Service
 * @category: services
 * @purpose: Local storage CRUD operations and data persistence
 * @tags: @local-storage @crud @data-persistence
 */

import { getFromStorage, setInStorage, removeFromStorage } from '../utils/helpers';
import { STORAGE_KEYS } from '../utils/constants';

// ==================== GENERIC STORAGE OPERATIONS ====================

/**
 * Gets all items from a storage key
 * @param {string} key - Storage key
 * @returns {Array} - Array of items
 */
export const getAll = (key) => {
  return getFromStorage(key, []);
};

/**
 * Gets a single item by ID
 * @param {string} key - Storage key
 * @param {string} id - Item ID
 * @returns {Object|null} - Item object or null
 */
export const getById = (key, id) => {
  const items = getAll(key);
  return items.find(item => item.id === id) || null;
};

/**
 * Creates a new item
 * @param {string} key - Storage key
 * @param {Object} item - Item to create
 * @returns {Object} - Created item
 */
export const create = (key, item) => {
  const items = getAll(key);
  const newItem = {
    ...item,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  items.push(newItem);
  setInStorage(key, items);
  return newItem;
};

/**
 * Updates an existing item
 * @param {string} key - Storage key
 * @param {string} id - Item ID
 * @param {Object} updates - Updates to apply
 * @returns {Object|null} - Updated item or null
 */
export const update = (key, id, updates) => {
  const items = getAll(key);
  const index = items.findIndex(item => item.id === id);

  if (index === -1) return null;

  const updatedItem = {
    ...items[index],
    ...updates,
    id, // Ensure ID doesn't change
    createdAt: items[index].createdAt, // Preserve creation date
    updatedAt: new Date().toISOString(),
  };

  items[index] = updatedItem;
  setInStorage(key, items);
  return updatedItem;
};

/**
 * Deletes an item
 * @param {string} key - Storage key
 * @param {string} id - Item ID
 * @returns {boolean} - True if deleted successfully
 */
export const deleteItem = (key, id) => {
  const items = getAll(key);
  const filtered = items.filter(item => item.id !== id);

  if (filtered.length === items.length) return false;

  setInStorage(key, filtered);
  return true;
};

/**
 * Deletes multiple items
 * @param {string} key - Storage key
 * @param {Array} ids - Array of item IDs
 * @returns {number} - Number of items deleted
 */
export const deleteMany = (key, ids) => {
  const items = getAll(key);
  const filtered = items.filter(item => !ids.includes(item.id));
  const deletedCount = items.length - filtered.length;

  setInStorage(key, filtered);
  return deletedCount;
};

/**
 * Clears all items from a storage key
 * @param {string} key - Storage key
 * @returns {boolean} - True if cleared successfully
 */
export const clear = (key) => {
  return setInStorage(key, []);
};

/**
 * Gets count of items
 * @param {string} key - Storage key
 * @returns {number} - Number of items
 */
export const count = (key) => {
  return getAll(key).length;
};

/**
 * Checks if an item exists
 * @param {string} key - Storage key
 * @param {string} id - Item ID
 * @returns {boolean} - True if item exists
 */
export const exists = (key, id) => {
  return getById(key, id) !== null;
};

/**
 * Bulk creates multiple items
 * @param {string} key - Storage key
 * @param {Array} itemsToCreate - Array of items to create
 * @returns {Array} - Array of created items
 */
export const bulkCreate = (key, itemsToCreate) => {
  const existingItems = getAll(key);
  const now = new Date().toISOString();

  const newItems = itemsToCreate.map(item => ({
    ...item,
    createdAt: now,
    updatedAt: now,
  }));

  const allItems = [...existingItems, ...newItems];
  setInStorage(key, allItems);
  return newItems;
};

/**
 * Bulk updates multiple items
 * @param {string} key - Storage key
 * @param {Array} updates - Array of { id, ...updates } objects
 * @returns {Array} - Array of updated items
 */
export const bulkUpdate = (key, updates) => {
  const items = getAll(key);
  const now = new Date().toISOString();
  const updateMap = new Map(updates.map(u => [u.id, u]));

  const updatedItems = items.map(item => {
    if (updateMap.has(item.id)) {
      return {
        ...item,
        ...updateMap.get(item.id),
        id: item.id,
        createdAt: item.createdAt,
        updatedAt: now,
      };
    }
    return item;
  });

  setInStorage(key, updatedItems);
  return updatedItems.filter(item => updateMap.has(item.id));
};

// ==================== BACKUP & RESTORE ====================

/**
 * Creates a backup of all CRM data
 * @returns {Object} - Backup object with all data
 */
export const createBackup = () => {
  return {
    contacts: getAll(STORAGE_KEYS.CONTACTS),
    companies: getAll(STORAGE_KEYS.COMPANIES),
    deals: getAll(STORAGE_KEYS.DEALS),
    tasks: getAll(STORAGE_KEYS.TASKS),
    activities: getAll(STORAGE_KEYS.ACTIVITIES),
    tags: getAll(STORAGE_KEYS.TAGS),
    settings: getFromStorage(STORAGE_KEYS.SETTINGS, {}),
    backupDate: new Date().toISOString(),
    version: '1.0.0',
  };
};

/**
 * Restores data from a backup
 * @param {Object} backup - Backup object
 * @param {boolean} merge - If true, merges with existing data; if false, replaces
 * @returns {boolean} - True if restored successfully
 */
export const restoreBackup = (backup, merge = false) => {
  try {
    if (merge) {
      // Merge with existing data
      Object.keys(STORAGE_KEYS).forEach(key => {
        const storageKey = STORAGE_KEYS[key];
        const backupKey = key.toLowerCase();

        if (backup[backupKey]) {
          const existing = getAll(storageKey);
          const merged = [...existing];

          backup[backupKey].forEach(item => {
            const existingIndex = merged.findIndex(e => e.id === item.id);
            if (existingIndex >= 0) {
              merged[existingIndex] = item;
            } else {
              merged.push(item);
            }
          });

          setInStorage(storageKey, merged);
        }
      });
    } else {
      // Replace existing data
      if (backup.contacts) setInStorage(STORAGE_KEYS.CONTACTS, backup.contacts);
      if (backup.companies) setInStorage(STORAGE_KEYS.COMPANIES, backup.companies);
      if (backup.deals) setInStorage(STORAGE_KEYS.DEALS, backup.deals);
      if (backup.tasks) setInStorage(STORAGE_KEYS.TASKS, backup.tasks);
      if (backup.activities) setInStorage(STORAGE_KEYS.ACTIVITIES, backup.activities);
      if (backup.tags) setInStorage(STORAGE_KEYS.TAGS, backup.tags);
      if (backup.settings) setInStorage(STORAGE_KEYS.SETTINGS, backup.settings);
    }

    return true;
  } catch (error) {
    console.error('Error restoring backup:', error);
    return false;
  }
};

/**
 * Clears all CRM data
 * @returns {boolean} - True if cleared successfully
 */
export const clearAllData = () => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      if (key === STORAGE_KEYS.SETTINGS) {
        // Keep settings
        return;
      }
      clear(key);
    });
    return true;
  } catch (error) {
    console.error('Error clearing all data:', error);
    return false;
  }
};

// ==================== STATISTICS ====================

/**
 * Gets storage statistics
 * @returns {Object} - Object with storage statistics
 */
export const getStorageStats = () => {
  return {
    contacts: count(STORAGE_KEYS.CONTACTS),
    companies: count(STORAGE_KEYS.COMPANIES),
    deals: count(STORAGE_KEYS.DEALS),
    tasks: count(STORAGE_KEYS.TASKS),
    activities: count(STORAGE_KEYS.ACTIVITIES),
    tags: count(STORAGE_KEYS.TAGS),
    total:
      count(STORAGE_KEYS.CONTACTS) +
      count(STORAGE_KEYS.COMPANIES) +
      count(STORAGE_KEYS.DEALS) +
      count(STORAGE_KEYS.TASKS),
  };
};

/**
 * Calculates approximate storage size in bytes
 * @returns {number} - Approximate size in bytes
 */
export const getStorageSize = () => {
  let size = 0;

  Object.values(STORAGE_KEYS).forEach(key => {
    try {
      const data = localStorage.getItem(key);
      if (data) {
        size += data.length * 2; // JavaScript strings are UTF-16
      }
    } catch (error) {
      console.error(`Error calculating size for ${key}:`, error);
    }
  });

  return size;
};

// ==================== EXPORT ====================

export default {
  getAll,
  getById,
  create,
  update,
  deleteItem,
  deleteMany,
  clear,
  count,
  exists,
  bulkCreate,
  bulkUpdate,
  createBackup,
  restoreBackup,
  clearAllData,
  getStorageStats,
  getStorageSize,
};
