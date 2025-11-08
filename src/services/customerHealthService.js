/**
 * Customer Health Service
 * @category: services
 * @purpose: Calculate and analyze customer health scores
 * @tags: @customer-health @analytics @scoring
 */

import { getAllContacts } from './contactService';
import { getAllDeals, getDealsByContact } from './dealService';
import { getAllActivities, getActivitiesByEntity } from './activityService';
import { getAllTasks } from './taskService';
import { DEAL_STAGES, CONTACT_STATUS } from '../utils/constants';

// ==================== HEALTH SCORE THRESHOLDS ====================

export const HEALTH_SCORE_THRESHOLDS = {
  HEALTHY: 80,
  AT_RISK: 50,
  CRITICAL: 0,
};

export const HEALTH_STATUS = {
  HEALTHY: 'healthy',
  AT_RISK: 'at_risk',
  CRITICAL: 'critical',
};

export const HEALTH_STATUS_LABELS = {
  [HEALTH_STATUS.HEALTHY]: 'Healthy',
  [HEALTH_STATUS.AT_RISK]: 'At Risk',
  [HEALTH_STATUS.CRITICAL]: 'Critical',
};

export const HEALTH_STATUS_COLORS = {
  [HEALTH_STATUS.HEALTHY]: 'success',
  [HEALTH_STATUS.AT_RISK]: 'warning',
  [HEALTH_STATUS.CRITICAL]: 'danger',
};

// ==================== HEALTH SCORE CALCULATION ====================

/**
 * Calculates health score for a contact
 * @param {Object} contact - Contact object
 * @returns {Object} - Health score details
 */
export const calculateContactHealthScore = (contact) => {
  let score = 50; // Base score
  const factors = [];

  // Get related data
  const contactDeals = getDealsByContact(contact.id);
  const contactActivities = getActivitiesByEntity('contact', contact.id);
  const allTasks = getAllTasks();
  const contactTasks = allTasks.filter(
    t => t.relatedTo?.type === 'contact' && t.relatedTo?.id === contact.id
  );

  // Factor 1: Active deals (+10 points per active deal, max 20)
  const activeDeals = contactDeals.filter(
    d => d.stage !== DEAL_STAGES.CLOSED_WON && d.stage !== DEAL_STAGES.CLOSED_LOST
  );
  const activeDealPoints = Math.min(activeDeals.length * 10, 20);
  score += activeDealPoints;
  if (activeDealPoints > 0) {
    factors.push({
      name: 'Active Deals',
      impact: activeDealPoints,
      description: `${activeDeals.length} active deal(s)`,
    });
  }

  // Factor 2: Won deals (+5 points per won deal, max 15)
  const wonDeals = contactDeals.filter(d => d.stage === DEAL_STAGES.CLOSED_WON);
  const wonDealPoints = Math.min(wonDeals.length * 5, 15);
  score += wonDealPoints;
  if (wonDealPoints > 0) {
    factors.push({
      name: 'Won Deals',
      impact: wonDealPoints,
      description: `${wonDeals.length} won deal(s)`,
    });
  }

  // Factor 3: Lost deals (-5 points per lost deal, max -15)
  const lostDeals = contactDeals.filter(d => d.stage === DEAL_STAGES.CLOSED_LOST);
  const lostDealPoints = Math.max(lostDeals.length * -5, -15);
  score += lostDealPoints;
  if (lostDealPoints < 0) {
    factors.push({
      name: 'Lost Deals',
      impact: lostDealPoints,
      description: `${lostDeals.length} lost deal(s)`,
    });
  }

  // Factor 4: Recent activity
  const now = new Date();
  const daysSinceLastActivity = contactActivities.length > 0
    ? Math.floor((now - new Date(contactActivities[0].timestamp)) / (1000 * 60 * 60 * 24))
    : Infinity;

  if (daysSinceLastActivity <= 7) {
    score += 15;
    factors.push({
      name: 'Recent Activity',
      impact: 15,
      description: 'Activity within last 7 days',
    });
  } else if (daysSinceLastActivity <= 30) {
    score += 10;
    factors.push({
      name: 'Recent Activity',
      impact: 10,
      description: 'Activity within last 30 days',
    });
  } else if (daysSinceLastActivity >= 60) {
    score -= 20;
    factors.push({
      name: 'Inactive',
      impact: -20,
      description: `No activity for ${daysSinceLastActivity} days`,
    });
  }

  // Factor 5: Overdue tasks (-10 points per overdue task, max -30)
  const overdueTasks = contactTasks.filter(t => {
    if (t.status === 'completed' || !t.dueDate) return false;
    return new Date(t.dueDate) < now;
  });
  const overdueTaskPoints = Math.max(overdueTasks.length * -10, -30);
  score += overdueTaskPoints;
  if (overdueTaskPoints < 0) {
    factors.push({
      name: 'Overdue Tasks',
      impact: overdueTaskPoints,
      description: `${overdueTasks.length} overdue task(s)`,
    });
  }

  // Factor 6: Contact status (inactive = -25 points)
  if (contact.status === CONTACT_STATUS.INACTIVE) {
    score -= 25;
    factors.push({
      name: 'Inactive Status',
      impact: -25,
      description: 'Contact marked as inactive',
    });
  }

  // Ensure score is between 0 and 100
  score = Math.max(0, Math.min(100, score));

  // Determine health status
  let status = HEALTH_STATUS.CRITICAL;
  if (score >= HEALTH_SCORE_THRESHOLDS.HEALTHY) {
    status = HEALTH_STATUS.HEALTHY;
  } else if (score >= HEALTH_SCORE_THRESHOLDS.AT_RISK) {
    status = HEALTH_STATUS.AT_RISK;
  }

  return {
    contactId: contact.id,
    contactName: `${contact.firstName} ${contact.lastName}`,
    score: Math.round(score),
    status,
    factors,
    metrics: {
      activeDeals: activeDeals.length,
      wonDeals: wonDeals.length,
      lostDeals: lostDeals.length,
      daysSinceLastActivity,
      overdueTasks: overdueTasks.length,
      totalDeals: contactDeals.length,
      totalActivities: contactActivities.length,
    },
  };
};

/**
 * Gets health scores for all contacts
 * @returns {Array} - Array of health score objects
 */
export const getAllContactHealthScores = () => {
  const contacts = getAllContacts();
  return contacts.map(contact => calculateContactHealthScore(contact));
};

/**
 * Gets contacts grouped by health status
 * @returns {Object} - Contacts grouped by health status
 */
export const getContactsByHealthStatus = () => {
  const healthScores = getAllContactHealthScores();

  return {
    [HEALTH_STATUS.HEALTHY]: healthScores.filter(h => h.status === HEALTH_STATUS.HEALTHY),
    [HEALTH_STATUS.AT_RISK]: healthScores.filter(h => h.status === HEALTH_STATUS.AT_RISK),
    [HEALTH_STATUS.CRITICAL]: healthScores.filter(h => h.status === HEALTH_STATUS.CRITICAL),
  };
};

/**
 * Gets top healthy customers
 * @param {number} limit - Number of customers to return
 * @returns {Array} - Top healthy customers
 */
export const getTopHealthyCustomers = (limit = 5) => {
  const healthScores = getAllContactHealthScores();
  return healthScores
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
};

/**
 * Gets customers at risk
 * @param {number} limit - Number of customers to return
 * @returns {Array} - Customers at risk
 */
export const getAtRiskCustomers = (limit = 10) => {
  const healthScores = getAllContactHealthScores();
  return healthScores
    .filter(h => h.status === HEALTH_STATUS.AT_RISK)
    .sort((a, b) => a.score - b.score)
    .slice(0, limit);
};

/**
 * Gets critical customers requiring attention
 * @param {number} limit - Number of customers to return
 * @returns {Array} - Critical customers
 */
export const getCriticalCustomers = (limit = 10) => {
  const healthScores = getAllContactHealthScores();
  return healthScores
    .filter(h => h.status === HEALTH_STATUS.CRITICAL)
    .sort((a, b) => a.score - b.score)
    .slice(0, limit);
};

/**
 * Gets overall health statistics
 * @returns {Object} - Health statistics
 */
export const getHealthStatistics = () => {
  const healthScores = getAllContactHealthScores();
  const grouped = getContactsByHealthStatus();

  const totalScore = healthScores.reduce((sum, h) => sum + h.score, 0);
  const avgScore = healthScores.length > 0 ? totalScore / healthScores.length : 0;

  return {
    total: healthScores.length,
    averageScore: Math.round(avgScore),
    healthy: grouped[HEALTH_STATUS.HEALTHY].length,
    atRisk: grouped[HEALTH_STATUS.AT_RISK].length,
    critical: grouped[HEALTH_STATUS.CRITICAL].length,
    healthyPercentage: healthScores.length > 0
      ? Math.round((grouped[HEALTH_STATUS.HEALTHY].length / healthScores.length) * 100)
      : 0,
    atRiskPercentage: healthScores.length > 0
      ? Math.round((grouped[HEALTH_STATUS.AT_RISK].length / healthScores.length) * 100)
      : 0,
    criticalPercentage: healthScores.length > 0
      ? Math.round((grouped[HEALTH_STATUS.CRITICAL].length / healthScores.length) * 100)
      : 0,
  };
};

// ==================== EXPORT ====================

export default {
  calculateContactHealthScore,
  getAllContactHealthScores,
  getContactsByHealthStatus,
  getTopHealthyCustomers,
  getAtRiskCustomers,
  getCriticalCustomers,
  getHealthStatistics,
  HEALTH_SCORE_THRESHOLDS,
  HEALTH_STATUS,
  HEALTH_STATUS_LABELS,
  HEALTH_STATUS_COLORS,
};
