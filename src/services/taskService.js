/**
 * Task Service
 * @category: services
 * @purpose: Task CRUD operations and management
 * @tags: @tasks @todo @crud @priorities
 */

import { generateId, searchItems, sortBy, isOverdue } from '../utils/helpers';
import * as storage from './storageService';
import { STORAGE_KEYS, TASK_STATUS, TASK_PRIORITIES } from '../utils/constants';
import { validateTask } from '../utils/validators';

// ==================== CRUD OPERATIONS ====================

export const getAllTasks = () => {
  return storage.getAll(STORAGE_KEYS.TASKS);
};

export const getTaskById = (id) => {
  return storage.getById(STORAGE_KEYS.TASKS, id);
};

export const createTask = (taskData) => {
  const validation = validateTask(taskData);
  if (!validation.isValid) {
    return {
      success: false,
      errors: validation.errors,
    };
  }

  const task = {
    id: generateId(),
    title: taskData.title.trim(),
    description: taskData.description?.trim() || '',
    dueDate: taskData.dueDate || null,
    priority: taskData.priority || TASK_PRIORITIES.MEDIUM,
    status: taskData.status || TASK_STATUS.PENDING,
    assignedTo: taskData.assignedTo?.trim() || '',
    relatedTo: taskData.relatedTo || null,
    tags: taskData.tags || [],
    completedAt: null,
  };

  const created = storage.create(STORAGE_KEYS.TASKS, task);

  return {
    success: true,
    data: created,
  };
};

export const updateTask = (id, updates) => {
  const existing = getTaskById(id);
  if (!existing) {
    return {
      success: false,
      errors: { general: 'Task not found' },
    };
  }

  // If status is being changed to completed, set completedAt
  if (updates.status === TASK_STATUS.COMPLETED && !existing.completedAt) {
    updates.completedAt = new Date().toISOString();
  }

  // If status is being changed from completed, clear completedAt
  if (updates.status && updates.status !== TASK_STATUS.COMPLETED && existing.completedAt) {
    updates.completedAt = null;
  }

  const updatedData = { ...existing, ...updates };
  const validation = validateTask(updatedData);
  if (!validation.isValid) {
    return {
      success: false,
      errors: validation.errors,
    };
  }

  const updated = storage.update(STORAGE_KEYS.TASKS, id, updates);

  return {
    success: true,
    data: updated,
  };
};

export const deleteTask = (id) => {
  return storage.deleteItem(STORAGE_KEYS.TASKS, id);
};

// ==================== STATUS MANAGEMENT ====================

export const completeTask = (id) => {
  return updateTask(id, {
    status: TASK_STATUS.COMPLETED,
    completedAt: new Date().toISOString(),
  });
};

export const uncompleteTask = (id) => {
  return updateTask(id, {
    status: TASK_STATUS.PENDING,
    completedAt: null,
  });
};

export const toggleTaskStatus = (id) => {
  const task = getTaskById(id);
  if (!task) return { success: false, errors: { general: 'Task not found' } };

  if (task.status === TASK_STATUS.COMPLETED) {
    return uncompleteTask(id);
  } else {
    return completeTask(id);
  }
};

// ==================== SEARCH & FILTER ====================

export const searchTasks = (query) => {
  const tasks = getAllTasks();
  const fields = ['title', 'description', 'tags', 'assignedTo'];
  return searchItems(tasks, query, fields);
};

export const filterTasks = (criteria) => {
  let tasks = getAllTasks();

  if (criteria.status) {
    tasks = tasks.filter(t => t.status === criteria.status);
  }

  if (criteria.priority) {
    tasks = tasks.filter(t => t.priority === criteria.priority);
  }

  if (criteria.assignedTo) {
    tasks = tasks.filter(t => t.assignedTo === criteria.assignedTo);
  }

  if (criteria.relatedToType && criteria.relatedToId) {
    tasks = tasks.filter(
      t => t.relatedTo && t.relatedTo.type === criteria.relatedToType && t.relatedTo.id === criteria.relatedToId
    );
  }

  if (criteria.tags && criteria.tags.length > 0) {
    tasks = tasks.filter(t => criteria.tags.some(tag => t.tags.includes(tag)));
  }

  if (criteria.overdue) {
    tasks = tasks.filter(t => t.dueDate && isOverdue(t.dueDate) && t.status !== TASK_STATUS.COMPLETED);
  }

  if (criteria.query) {
    const fields = ['title', 'description'];
    tasks = searchItems(tasks, criteria.query, fields);
  }

  if (criteria.sortBy) {
    const [field, order] = criteria.sortBy.split('_');
    if (field === 'priority') {
      const priorityOrder = {
        [TASK_PRIORITIES.URGENT]: 0,
        [TASK_PRIORITIES.HIGH]: 1,
        [TASK_PRIORITIES.MEDIUM]: 2,
        [TASK_PRIORITIES.LOW]: 3,
      };
      tasks = tasks.sort((a, b) => {
        const comp = priorityOrder[a.priority] - priorityOrder[b.priority];
        return order === 'asc' ? comp : -comp;
      });
    } else if (field === 'dueDate') {
      tasks = sortBy(tasks, 'dueDate', order);
    } else {
      tasks = sortBy(tasks, 'createdAt', order === 'asc' ? 'desc' : 'asc');
    }
  }

  return tasks;
};

export const getTasksByStatus = (status) => {
  return getAllTasks().filter(t => t.status === status);
};

export const getTasksByPriority = (priority) => {
  return getAllTasks().filter(t => t.priority === priority);
};

export const getTasksRelatedTo = (entityType, entityId) => {
  return getAllTasks().filter(t => t.relatedTo && t.relatedTo.type === entityType && t.relatedTo.id === entityId);
};

// ==================== STATISTICS ====================

export const getTaskStats = () => {
  const tasks = getAllTasks();

  const pending = tasks.filter(t => t.status === TASK_STATUS.PENDING);
  const inProgress = tasks.filter(t => t.status === TASK_STATUS.IN_PROGRESS);
  const completed = tasks.filter(t => t.status === TASK_STATUS.COMPLETED);
  const overdue = tasks.filter(
    t => t.dueDate && isOverdue(t.dueDate) && t.status !== TASK_STATUS.COMPLETED
  );

  return {
    total: tasks.length,
    pending: pending.length,
    inProgress: inProgress.length,
    completed: completed.length,
    cancelled: tasks.filter(t => t.status === TASK_STATUS.CANCELLED).length,
    overdue: overdue.length,
    byPriority: {
      urgent: tasks.filter(t => t.priority === TASK_PRIORITIES.URGENT).length,
      high: tasks.filter(t => t.priority === TASK_PRIORITIES.HIGH).length,
      medium: tasks.filter(t => t.priority === TASK_PRIORITIES.MEDIUM).length,
      low: tasks.filter(t => t.priority === TASK_PRIORITIES.LOW).length,
    },
  };
};

export const getPendingTasks = () => {
  return getAllTasks().filter(t => t.status === TASK_STATUS.PENDING || t.status === TASK_STATUS.IN_PROGRESS);
};

export const getOverdueTasks = () => {
  const tasks = getAllTasks();
  return tasks.filter(
    t => t.dueDate && isOverdue(t.dueDate) && t.status !== TASK_STATUS.COMPLETED
  );
};

export const getUpcomingTasks = (daysAhead = 7) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const futureDate = new Date(today);
  futureDate.setDate(futureDate.getDate() + daysAhead);

  return getAllTasks().filter(t => {
    if (!t.dueDate) return false;
    if (t.status === TASK_STATUS.COMPLETED) return false;

    const dueDate = new Date(t.dueDate);
    dueDate.setHours(0, 0, 0, 0);

    return dueDate >= today && dueDate <= futureDate;
  });
};

export const getTasksDueToday = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  return getAllTasks().filter(t => {
    if (!t.dueDate) return false;
    if (t.status === TASK_STATUS.COMPLETED) return false;

    const dueDate = new Date(t.dueDate);
    dueDate.setHours(0, 0, 0, 0);

    return dueDate >= today && dueDate < tomorrow;
  });
};

export const getRecentTasks = (limit = 5) => {
  const tasks = getAllTasks();
  return sortBy(tasks, 'createdAt', 'desc').slice(0, limit);
};

export const getRecentlyCompletedTasks = (limit = 5) => {
  const tasks = getAllTasks().filter(t => t.status === TASK_STATUS.COMPLETED);
  return sortBy(tasks, 'completedAt', 'desc').slice(0, limit);
};

// ==================== BULK OPERATIONS ====================

export const bulkUpdateStatus = (taskIds, status) => {
  const updates = taskIds.map(id => ({
    id,
    status,
    ...(status === TASK_STATUS.COMPLETED && { completedAt: new Date().toISOString() }),
  }));

  storage.bulkUpdate(STORAGE_KEYS.TASKS, updates);
  return updates.length;
};

export const bulkDelete = (taskIds) => {
  return storage.deleteMany(STORAGE_KEYS.TASKS, taskIds);
};

export default {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  completeTask,
  uncompleteTask,
  toggleTaskStatus,
  searchTasks,
  filterTasks,
  getTasksByStatus,
  getTasksByPriority,
  getTasksRelatedTo,
  getTaskStats,
  getPendingTasks,
  getOverdueTasks,
  getUpcomingTasks,
  getTasksDueToday,
  getRecentTasks,
  getRecentlyCompletedTasks,
  bulkUpdateStatus,
  bulkDelete,
};
