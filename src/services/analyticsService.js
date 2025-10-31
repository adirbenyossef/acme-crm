/**
 * Analytics Service
 * @category: services
 * @purpose: Analytics, metrics, and reporting
 * @tags: @analytics @reports @metrics @calculations
 */

import { getDateRange, groupBy } from '../utils/helpers';
import * as contactService from './contactService';
import * as companyService from './companyService';
import * as dealService from './dealService';
import * as taskService from './taskService';
import * as activityService from './activityService';
import { DEAL_STAGES, TASK_STATUS } from '../utils/constants';

// ==================== DASHBOARD METRICS ====================

export const getDashboardMetrics = () => {
  const contactStats = contactService.getContactStats();
  const dealStats = dealService.getDealStats();
  const taskStats = taskService.getTaskStats();
  const companyStats = companyService.getCompanyStats();

  return {
    contacts: {
      total: contactStats.total,
      active: contactStats.active,
      inactive: contactStats.inactive,
    },
    companies: {
      total: companyStats.total,
    },
    deals: {
      total: dealStats.total,
      active: dealStats.active,
      won: dealStats.won,
      lost: dealStats.lost,
      totalValue: dealStats.totalValue,
      wonValue: dealStats.wonValue,
      activeValue: dealStats.activeValue,
      winRate: dealStats.winRate,
    },
    tasks: {
      total: taskStats.total,
      pending: taskStats.pending,
      inProgress: taskStats.inProgress,
      completed: taskStats.completed,
      overdue: taskStats.overdue,
    },
  };
};

// ==================== SALES ANALYTICS ====================

export const getSalesAnalytics = () => {
  const deals = dealService.getAllDeals();
  const wonDeals = deals.filter(d => d.stage === DEAL_STAGES.CLOSED_WON);

  // Group won deals by month
  const dealsByMonth = wonDeals.reduce((acc, deal) => {
    if (!deal.actualCloseDate) return acc;

    const date = new Date(deal.actualCloseDate);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

    if (!acc[monthKey]) {
      acc[monthKey] = {
        count: 0,
        value: 0,
        deals: [],
      };
    }

    acc[monthKey].count++;
    acc[monthKey].value += deal.value;
    acc[monthKey].deals.push(deal);

    return acc;
  }, {});

  return {
    totalRevenue: wonDeals.reduce((sum, d) => sum + d.value, 0),
    averageDealSize: wonDeals.length > 0 ? wonDeals.reduce((sum, d) => sum + d.value, 0) / wonDeals.length : 0,
    totalDealsWon: wonDeals.length,
    dealsByMonth,
  };
};

export const getPipelineAnalytics = () => {
  const forecast = dealService.getPipelineForecast();
  const conversionRates = dealService.getConversionRates();
  const dealStats = dealService.getDealStats();

  return {
    pipelineValue: forecast.totalValue,
    weightedPipeline: forecast.weightedValue,
    dealCount: forecast.count,
    averageDealValue: dealStats.averageDealValue,
    conversionRates,
    byStage: forecast.byStage,
  };
};

// ==================== ACTIVITY ANALYTICS ====================

export const getActivityAnalytics = (days = 30) => {
  const { start, end } = getDateRange('month');
  const activities = activityService.getActivitiesInDateRange(start, end);

  // Group activities by day
  const activitiesByDay = activities.reduce((acc, activity) => {
    const date = new Date(activity.timestamp);
    const dayKey = date.toISOString().split('T')[0];

    if (!acc[dayKey]) {
      acc[dayKey] = {
        date: dayKey,
        count: 0,
        byType: {},
      };
    }

    acc[dayKey].count++;
    acc[dayKey].byType[activity.type] = (acc[dayKey].byType[activity.type] || 0) + 1;

    return acc;
  }, {});

  return {
    totalActivities: activities.length,
    dailyAverage: activities.length / days,
    activitiesByDay,
    byType: activities.reduce((acc, a) => {
      acc[a.type] = (acc[a.type] || 0) + 1;
      return acc;
    }, {}),
  };
};

// ==================== CONTACT ANALYTICS ====================

export const getContactAnalytics = () => {
  const contacts = contactService.getAllContacts();

  // Contacts by company
  const withCompany = contacts.filter(c => c.companyId).length;
  const withoutCompany = contacts.filter(c => !c.companyId).length;

  // Contacts added over time
  const contactsByMonth = contacts.reduce((acc, contact) => {
    const date = new Date(contact.createdAt);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

    acc[monthKey] = (acc[monthKey] || 0) + 1;
    return acc;
  }, {});

  // Most common tags
  const tagCounts = contacts.reduce((acc, contact) => {
    contact.tags.forEach(tag => {
      acc[tag] = (acc[tag] || 0) + 1;
    });
    return acc;
  }, {});

  return {
    total: contacts.length,
    withCompany,
    withoutCompany,
    contactsByMonth,
    topTags: Object.entries(tagCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([tag, count]) => ({ tag, count })),
  };
};

// ==================== TASK ANALYTICS ====================

export const getTaskAnalytics = () => {
  const tasks = taskService.getAllTasks();
  const taskStats = taskService.getTaskStats();

  // Completion rate
  const completionRate = tasks.length > 0 ? (taskStats.completed / tasks.length) * 100 : 0;

  // Average completion time
  const completedTasks = tasks.filter(t => t.status === TASK_STATUS.COMPLETED && t.completedAt);
  let avgCompletionTime = 0;

  if (completedTasks.length > 0) {
    const totalTime = completedTasks.reduce((sum, task) => {
      const created = new Date(task.createdAt);
      const completed = new Date(task.completedAt);
      return sum + (completed - created);
    }, 0);

    avgCompletionTime = totalTime / completedTasks.length / (1000 * 60 * 60 * 24); // Days
  }

  // Tasks by month
  const tasksByMonth = tasks.reduce((acc, task) => {
    const date = new Date(task.createdAt);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

    if (!acc[monthKey]) {
      acc[monthKey] = { total: 0, completed: 0 };
    }

    acc[monthKey].total++;
    if (task.status === TASK_STATUS.COMPLETED) {
      acc[monthKey].completed++;
    }

    return acc;
  }, {});

  return {
    total: tasks.length,
    completionRate,
    avgCompletionTime: avgCompletionTime.toFixed(1),
    byStatus: {
      pending: taskStats.pending,
      inProgress: taskStats.inProgress,
      completed: taskStats.completed,
      cancelled: taskStats.cancelled,
    },
    byPriority: taskStats.byPriority,
    overdue: taskStats.overdue,
    tasksByMonth,
  };
};

// ==================== COMPANY ANALYTICS ====================

export const getCompanyAnalytics = () => {
  const companies = companyService.getAllCompanies();
  const companyStats = companyService.getCompanyStats();

  // Revenue distribution
  const totalRevenue = companies.reduce((sum, c) => sum + (c.revenue || 0), 0);
  const avgRevenue = companies.length > 0 ? totalRevenue / companies.length : 0;

  // Employee distribution
  const totalEmployees = companies.reduce((sum, c) => sum + (c.employees || 0), 0);
  const avgEmployees = companies.length > 0 ? totalEmployees / companies.length : 0;

  // Companies by country
  const byCountry = groupBy(companies.filter(c => c.country), 'country');
  const topCountries = Object.entries(byCountry)
    .map(([country, companies]) => ({ country, count: companies.length }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  return {
    total: companies.length,
    totalRevenue,
    avgRevenue,
    totalEmployees,
    avgEmployees,
    byIndustry: companyStats.byIndustry,
    topCountries,
  };
};

// ==================== TIME RANGE REPORTS ====================

export const getReportForDateRange = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);

  // Filter all data by date range
  const contacts = contactService.getAllContacts().filter(c => {
    const date = new Date(c.createdAt);
    return date >= start && date <= end;
  });

  const deals = dealService.getAllDeals().filter(d => {
    const date = new Date(d.createdAt);
    return date >= start && date <= end;
  });

  const tasks = taskService.getAllTasks().filter(t => {
    const date = new Date(t.createdAt);
    return date >= start && date <= end;
  });

  const wonDeals = deals.filter(d => d.stage === DEAL_STAGES.CLOSED_WON);
  const revenue = wonDeals.reduce((sum, d) => sum + d.value, 0);

  return {
    period: {
      start: startDate,
      end: endDate,
    },
    contacts: {
      created: contacts.length,
    },
    deals: {
      created: deals.length,
      won: wonDeals.length,
      revenue,
    },
    tasks: {
      created: tasks.length,
      completed: tasks.filter(t => t.status === TASK_STATUS.COMPLETED).length,
    },
  };
};

// ==================== TOP PERFORMERS ====================

export const getTopPerformers = () => {
  const deals = dealService.getAllDeals();

  // Top contacts by deal value
  const contactDealValue = deals.reduce((acc, deal) => {
    if (deal.stage === DEAL_STAGES.CLOSED_WON) {
      acc[deal.contactId] = (acc[deal.contactId] || 0) + deal.value;
    }
    return acc;
  }, {});

  const topContacts = Object.entries(contactDealValue)
    .map(([contactId, value]) => {
      const contact = contactService.getContactById(contactId);
      return contact ? { contactId, contact, value } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);

  // Top companies by deal value
  const companyDealValue = deals.reduce((acc, deal) => {
    if (deal.stage === DEAL_STAGES.CLOSED_WON && deal.companyId) {
      acc[deal.companyId] = (acc[deal.companyId] || 0) + deal.value;
    }
    return acc;
  }, {});

  const topCompanies = Object.entries(companyDealValue)
    .map(([companyId, value]) => {
      const company = companyService.getCompanyById(companyId);
      return company ? { companyId, company, value } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);

  return {
    topContacts,
    topCompanies,
  };
};

// ==================== EXPORT ====================

export default {
  getDashboardMetrics,
  getSalesAnalytics,
  getPipelineAnalytics,
  getActivityAnalytics,
  getContactAnalytics,
  getTaskAnalytics,
  getCompanyAnalytics,
  getReportForDateRange,
  getTopPerformers,
};
