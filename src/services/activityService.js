/**
 * Activity Service
 * @category: services
 * @purpose: Activity log tracking and timeline management
 * @tags: @activity-log @timeline @history
 */

import { generateId, sortBy } from '../utils/helpers';
import * as storage from './storageService';
import { STORAGE_KEYS, ACTIVITY_TYPES } from '../utils/constants';

// ==================== CRUD OPERATIONS ====================

export const getAllActivities = () => {
  return storage.getAll(STORAGE_KEYS.ACTIVITIES);
};

export const getActivityById = (id) => {
  return storage.getById(STORAGE_KEYS.ACTIVITIES, id);
};

export const logActivity = (activityData) => {
  const activity = {
    id: generateId(),
    type: activityData.type,
    entityType: activityData.entityType,
    entityId: activityData.entityId,
    description: activityData.description,
    user: activityData.user || 'System',
    timestamp: new Date().toISOString(),
    metadata: activityData.metadata || {},
  };

  return storage.create(STORAGE_KEYS.ACTIVITIES, activity);
};

export const deleteActivity = (id) => {
  return storage.deleteItem(STORAGE_KEYS.ACTIVITIES, id);
};

export const clearActivities = () => {
  return storage.clear(STORAGE_KEYS.ACTIVITIES);
};

// ==================== QUERY OPERATIONS ====================

export const getActivitiesByEntity = (entityType, entityId) => {
  const activities = getAllActivities();
  return activities
    .filter(a => a.entityType === entityType && a.entityId === entityId)
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

export const getActivitiesByType = (type) => {
  return getAllActivities().filter(a => a.type === type);
};

export const getRecentActivities = (limit = 20) => {
  const activities = getAllActivities();
  return sortBy(activities, 'timestamp', 'desc').slice(0, limit);
};

export const getActivitiesInDateRange = (startDate, endDate) => {
  const activities = getAllActivities();
  const start = new Date(startDate);
  const end = new Date(endDate);

  return activities.filter(a => {
    const timestamp = new Date(a.timestamp);
    return timestamp >= start && timestamp <= end;
  });
};

export const getActivitiesToday = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  return getActivitiesInDateRange(today, tomorrow);
};

// ==================== HELPER FUNCTIONS ====================

export const logContactActivity = (type, contactId, description, metadata = {}) => {
  return logActivity({
    type,
    entityType: 'contact',
    entityId: contactId,
    description,
    metadata,
  });
};

export const logCompanyActivity = (type, companyId, description, metadata = {}) => {
  return logActivity({
    type,
    entityType: 'company',
    entityId: companyId,
    description,
    metadata,
  });
};

export const logDealActivity = (type, dealId, description, metadata = {}) => {
  return logActivity({
    type,
    entityType: 'deal',
    entityId: dealId,
    description,
    metadata,
  });
};

export const logTaskActivity = (type, taskId, description, metadata = {}) => {
  return logActivity({
    type,
    entityType: 'task',
    entityId: taskId,
    description,
    metadata,
  });
};

// ==================== SPECIFIC ACTIVITY LOGGERS ====================

export const logContactCreated = (contactId, contactName) => {
  return logContactActivity(
    ACTIVITY_TYPES.CONTACT_CREATED,
    contactId,
    `Contact created: ${contactName}`
  );
};

export const logContactUpdated = (contactId, contactName) => {
  return logContactActivity(
    ACTIVITY_TYPES.CONTACT_UPDATED,
    contactId,
    `Contact updated: ${contactName}`
  );
};

export const logContactDeleted = (contactId, contactName) => {
  return logContactActivity(
    ACTIVITY_TYPES.CONTACT_DELETED,
    contactId,
    `Contact deleted: ${contactName}`
  );
};

export const logCompanyCreated = (companyId, companyName) => {
  return logCompanyActivity(
    ACTIVITY_TYPES.COMPANY_CREATED,
    companyId,
    `Company created: ${companyName}`
  );
};

export const logCompanyUpdated = (companyId, companyName) => {
  return logCompanyActivity(
    ACTIVITY_TYPES.COMPANY_UPDATED,
    companyId,
    `Company updated: ${companyName}`
  );
};

export const logDealCreated = (dealId, dealTitle) => {
  return logDealActivity(
    ACTIVITY_TYPES.DEAL_CREATED,
    dealId,
    `Deal created: ${dealTitle}`
  );
};

export const logDealUpdated = (dealId, dealTitle) => {
  return logDealActivity(
    ACTIVITY_TYPES.DEAL_UPDATED,
    dealId,
    `Deal updated: ${dealTitle}`
  );
};

export const logDealStageChanged = (dealId, dealTitle, oldStage, newStage) => {
  return logDealActivity(
    ACTIVITY_TYPES.DEAL_STAGE_CHANGED,
    dealId,
    `Deal "${dealTitle}" moved from ${oldStage} to ${newStage}`,
    { oldStage, newStage }
  );
};

export const logDealClosed = (dealId, dealTitle, stage) => {
  return logDealActivity(
    ACTIVITY_TYPES.DEAL_CLOSED,
    dealId,
    `Deal "${dealTitle}" closed as ${stage}`,
    { stage }
  );
};

export const logTaskCreated = (taskId, taskTitle) => {
  return logTaskActivity(
    ACTIVITY_TYPES.TASK_CREATED,
    taskId,
    `Task created: ${taskTitle}`
  );
};

export const logTaskCompleted = (taskId, taskTitle) => {
  return logTaskActivity(
    ACTIVITY_TYPES.TASK_COMPLETED,
    taskId,
    `Task completed: ${taskTitle}`
  );
};

// ==================== STATISTICS ====================

export const getActivityStats = () => {
  const activities = getAllActivities();

  return {
    total: activities.length,
    today: getActivitiesToday().length,
    byType: activities.reduce((acc, a) => {
      acc[a.type] = (acc[a.type] || 0) + 1;
      return acc;
    }, {}),
    byEntityType: activities.reduce((acc, a) => {
      acc[a.entityType] = (acc[a.entityType] || 0) + 1;
      return acc;
    }, {}),
  };
};

export default {
  getAllActivities,
  getActivityById,
  logActivity,
  deleteActivity,
  clearActivities,
  getActivitiesByEntity,
  getActivitiesByType,
  getRecentActivities,
  getActivitiesInDateRange,
  getActivitiesToday,
  logContactActivity,
  logCompanyActivity,
  logDealActivity,
  logTaskActivity,
  logContactCreated,
  logContactUpdated,
  logContactDeleted,
  logCompanyCreated,
  logCompanyUpdated,
  logDealCreated,
  logDealUpdated,
  logDealStageChanged,
  logDealClosed,
  logTaskCreated,
  logTaskCompleted,
  getActivityStats,
};
