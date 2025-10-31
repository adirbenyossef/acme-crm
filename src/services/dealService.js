/**
 * Deal Service
 * @category: services
 * @purpose: Deal CRUD operations, pipeline management, and forecasting
 * @tags: @deals @pipeline @crud @search
 */

import { generateId, searchItems, sortBy, groupBy } from '../utils/helpers';
import * as storage from './storageService';
import { STORAGE_KEYS, DEAL_STAGES } from '../utils/constants';
import { validateDeal } from '../utils/validators';

// ==================== CRUD OPERATIONS ====================

export const getAllDeals = () => {
  return storage.getAll(STORAGE_KEYS.DEALS);
};

export const getDealById = (id) => {
  return storage.getById(STORAGE_KEYS.DEALS, id);
};

export const createDeal = (dealData) => {
  const validation = validateDeal(dealData);
  if (!validation.isValid) {
    return {
      success: false,
      errors: validation.errors,
    };
  }

  const deal = {
    id: generateId(),
    title: dealData.title.trim(),
    value: Number(dealData.value),
    currency: dealData.currency || 'USD',
    stage: dealData.stage || DEAL_STAGES.LEAD,
    contactId: dealData.contactId,
    companyId: dealData.companyId || null,
    probability: dealData.probability || 0,
    expectedCloseDate: dealData.expectedCloseDate || null,
    actualCloseDate: null,
    tags: dealData.tags || [],
    notes: dealData.notes?.trim() || '',
  };

  const created = storage.create(STORAGE_KEYS.DEALS, deal);

  return {
    success: true,
    data: created,
  };
};

export const updateDeal = (id, updates) => {
  const existing = getDealById(id);
  if (!existing) {
    return {
      success: false,
      errors: { general: 'Deal not found' },
    };
  }

  // If stage is being changed to closed_won or closed_lost, set actualCloseDate
  if (
    updates.stage &&
    (updates.stage === DEAL_STAGES.CLOSED_WON || updates.stage === DEAL_STAGES.CLOSED_LOST) &&
    !existing.actualCloseDate
  ) {
    updates.actualCloseDate = new Date().toISOString();
  }

  const updatedData = { ...existing, ...updates };
  const validation = validateDeal(updatedData);
  if (!validation.isValid) {
    return {
      success: false,
      errors: validation.errors,
    };
  }

  const updated = storage.update(STORAGE_KEYS.DEALS, id, updates);

  return {
    success: true,
    data: updated,
    stageChanged: updates.stage && updates.stage !== existing.stage,
  };
};

export const deleteDeal = (id) => {
  return storage.deleteItem(STORAGE_KEYS.DEALS, id);
};

// ==================== STAGE MANAGEMENT ====================

export const changeDealStage = (id, newStage) => {
  return updateDeal(id, { stage: newStage });
};

export const getDealsByStage = (stage) => {
  return getAllDeals().filter(d => d.stage === stage);
};

export const getDealsGroupedByStage = () => {
  return groupBy(getAllDeals(), 'stage');
};

export const moveDealToNextStage = (id) => {
  const deal = getDealById(id);
  if (!deal) return { success: false, errors: { general: 'Deal not found' } };

  const stageOrder = [
    DEAL_STAGES.LEAD,
    DEAL_STAGES.QUALIFIED,
    DEAL_STAGES.PROPOSAL,
    DEAL_STAGES.NEGOTIATION,
    DEAL_STAGES.CLOSED_WON,
  ];

  const currentIndex = stageOrder.indexOf(deal.stage);
  if (currentIndex === -1 || currentIndex === stageOrder.length - 1) {
    return { success: false, errors: { general: 'Cannot move to next stage' } };
  }

  const nextStage = stageOrder[currentIndex + 1];
  return changeDealStage(id, nextStage);
};

// ==================== SEARCH & FILTER ====================

export const searchDeals = (query) => {
  const deals = getAllDeals();
  const fields = ['title', 'tags'];
  return searchItems(deals, query, fields);
};

export const filterDeals = (criteria) => {
  let deals = getAllDeals();

  if (criteria.stage) {
    deals = deals.filter(d => d.stage === criteria.stage);
  }

  if (criteria.contactId) {
    deals = deals.filter(d => d.contactId === criteria.contactId);
  }

  if (criteria.companyId) {
    deals = deals.filter(d => d.companyId === criteria.companyId);
  }

  if (criteria.minValue) {
    deals = deals.filter(d => d.value >= criteria.minValue);
  }

  if (criteria.maxValue) {
    deals = deals.filter(d => d.value <= criteria.maxValue);
  }

  if (criteria.tags && criteria.tags.length > 0) {
    deals = deals.filter(d => criteria.tags.some(tag => d.tags.includes(tag)));
  }

  if (criteria.query) {
    const fields = ['title'];
    deals = searchItems(deals, criteria.query, fields);
  }

  if (criteria.sortBy) {
    const [field, order] = criteria.sortBy.split('_');
    if (field === 'value') {
      deals = sortBy(deals, 'value', order);
    } else if (field === 'date') {
      deals = sortBy(deals, 'createdAt', order === 'asc' ? 'desc' : 'asc');
    } else {
      deals = sortBy(deals, 'title', order);
    }
  }

  return deals;
};

export const getDealsByContact = (contactId) => {
  return getAllDeals().filter(d => d.contactId === contactId);
};

export const getDealsByCompany = (companyId) => {
  return getAllDeals().filter(d => d.companyId === companyId);
};

// ==================== STATISTICS & FORECASTING ====================

export const getDealStats = () => {
  const deals = getAllDeals();

  const won = deals.filter(d => d.stage === DEAL_STAGES.CLOSED_WON);
  const lost = deals.filter(d => d.stage === DEAL_STAGES.CLOSED_LOST);
  const active = deals.filter(
    d => d.stage !== DEAL_STAGES.CLOSED_WON && d.stage !== DEAL_STAGES.CLOSED_LOST
  );

  const totalValue = deals.reduce((sum, d) => sum + d.value, 0);
  const wonValue = won.reduce((sum, d) => sum + d.value, 0);
  const activeValue = active.reduce((sum, d) => sum + d.value, 0);

  return {
    total: deals.length,
    active: active.length,
    won: won.length,
    lost: lost.length,
    totalValue,
    wonValue,
    activeValue,
    averageDealValue: deals.length > 0 ? totalValue / deals.length : 0,
    winRate: won.length + lost.length > 0 ? (won.length / (won.length + lost.length)) * 100 : 0,
  };
};

export const getPipelineForecast = () => {
  const active = getAllDeals().filter(
    d => d.stage !== DEAL_STAGES.CLOSED_WON && d.stage !== DEAL_STAGES.CLOSED_LOST
  );

  return {
    totalValue: active.reduce((sum, d) => sum + d.value, 0),
    weightedValue: active.reduce((sum, d) => sum + d.value * (d.probability / 100), 0),
    count: active.length,
    byStage: active.reduce((acc, d) => {
      if (!acc[d.stage]) {
        acc[d.stage] = {
          count: 0,
          value: 0,
          weightedValue: 0,
        };
      }
      acc[d.stage].count++;
      acc[d.stage].value += d.value;
      acc[d.stage].weightedValue += d.value * (d.probability / 100);
      return acc;
    }, {}),
  };
};

export const getRecentDeals = (limit = 5) => {
  const deals = getAllDeals();
  return sortBy(deals, 'createdAt', 'desc').slice(0, limit);
};

export const getClosingDeals = (daysAhead = 30) => {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() + daysAhead);

  return getAllDeals().filter(d => {
    if (!d.expectedCloseDate) return false;
    if (d.stage === DEAL_STAGES.CLOSED_WON || d.stage === DEAL_STAGES.CLOSED_LOST) return false;
    const closeDate = new Date(d.expectedCloseDate);
    return closeDate <= cutoffDate;
  });
};

// ==================== CONVERSION METRICS ====================

export const getConversionRates = () => {
  const deals = getAllDeals();
  const grouped = groupBy(deals, 'stage');

  const stages = [
    DEAL_STAGES.LEAD,
    DEAL_STAGES.QUALIFIED,
    DEAL_STAGES.PROPOSAL,
    DEAL_STAGES.NEGOTIATION,
    DEAL_STAGES.CLOSED_WON,
  ];

  const rates = {};

  for (let i = 0; i < stages.length - 1; i++) {
    const currentStage = stages[i];
    const nextStage = stages[i + 1];

    const currentCount = (grouped[currentStage] || []).length;
    const nextCount = (grouped[nextStage] || []).length;

    rates[`${currentStage}_to_${nextStage}`] =
      currentCount > 0 ? (nextCount / currentCount) * 100 : 0;
  }

  return rates;
};

export default {
  getAllDeals,
  getDealById,
  createDeal,
  updateDeal,
  deleteDeal,
  changeDealStage,
  getDealsByStage,
  getDealsGroupedByStage,
  moveDealToNextStage,
  searchDeals,
  filterDeals,
  getDealsByContact,
  getDealsByCompany,
  getDealStats,
  getPipelineForecast,
  getRecentDeals,
  getClosingDeals,
  getConversionRates,
};
