/**
 * Company Service
 * @category: services
 * @purpose: Company CRUD operations, search, and filtering
 * @tags: @companies @crud @search @filter
 */

import { generateId, searchItems, sortBy } from '../utils/helpers';
import * as storage from './storageService';
import { STORAGE_KEYS } from '../utils/constants';
import { validateCompany } from '../utils/validators';

// ==================== CRUD OPERATIONS ====================

export const getAllCompanies = () => {
  return storage.getAll(STORAGE_KEYS.COMPANIES);
};

export const getCompanyById = (id) => {
  return storage.getById(STORAGE_KEYS.COMPANIES, id);
};

export const createCompany = (companyData) => {
  const validation = validateCompany(companyData);
  if (!validation.isValid) {
    return {
      success: false,
      errors: validation.errors,
    };
  }

  const company = {
    id: generateId(),
    name: companyData.name.trim(),
    industry: companyData.industry || '',
    website: companyData.website?.trim() || '',
    phone: companyData.phone?.trim() || '',
    address: companyData.address?.trim() || '',
    city: companyData.city?.trim() || '',
    state: companyData.state?.trim() || '',
    zipCode: companyData.zipCode?.trim() || '',
    country: companyData.country || '',
    employees: companyData.employees || null,
    revenue: companyData.revenue || null,
    tags: companyData.tags || [],
    notes: companyData.notes?.trim() || '',
  };

  const created = storage.create(STORAGE_KEYS.COMPANIES, company);

  return {
    success: true,
    data: created,
  };
};

export const updateCompany = (id, updates) => {
  const existing = getCompanyById(id);
  if (!existing) {
    return {
      success: false,
      errors: { general: 'Company not found' },
    };
  }

  const updatedData = { ...existing, ...updates };
  const validation = validateCompany(updatedData);
  if (!validation.isValid) {
    return {
      success: false,
      errors: validation.errors,
    };
  }

  const updated = storage.update(STORAGE_KEYS.COMPANIES, id, updates);

  return {
    success: true,
    data: updated,
  };
};

export const deleteCompany = (id) => {
  return storage.deleteItem(STORAGE_KEYS.COMPANIES, id);
};

// ==================== SEARCH & FILTER ====================

export const searchCompanies = (query) => {
  const companies = getAllCompanies();
  const fields = ['name', 'industry', 'city', 'state', 'country', 'tags'];
  return searchItems(companies, query, fields);
};

export const filterCompanies = (criteria) => {
  let companies = getAllCompanies();

  if (criteria.industry) {
    companies = companies.filter(c => c.industry === criteria.industry);
  }

  if (criteria.country) {
    companies = companies.filter(c => c.country === criteria.country);
  }

  if (criteria.tags && criteria.tags.length > 0) {
    companies = companies.filter(c =>
      criteria.tags.some(tag => c.tags.includes(tag))
    );
  }

  if (criteria.query) {
    const fields = ['name', 'industry', 'city', 'state'];
    companies = searchItems(companies, criteria.query, fields);
  }

  if (criteria.sortBy) {
    const [field, order] = criteria.sortBy.split('_');
    companies = sortBy(companies, field === 'name' ? 'name' : 'createdAt', order);
  }

  return companies;
};

export const getCompaniesByIndustry = (industry) => {
  return getAllCompanies().filter(c => c.industry === industry);
};

// ==================== STATISTICS ====================

export const getCompanyStats = () => {
  const companies = getAllCompanies();

  return {
    total: companies.length,
    withRevenue: companies.filter(c => c.revenue).length,
    byIndustry: companies.reduce((acc, c) => {
      if (c.industry) {
        acc[c.industry] = (acc[c.industry] || 0) + 1;
      }
      return acc;
    }, {}),
  };
};

export const getRecentCompanies = (limit = 5) => {
  const companies = getAllCompanies();
  return sortBy(companies, 'createdAt', 'desc').slice(0, limit);
};

export default {
  getAllCompanies,
  getCompanyById,
  createCompany,
  updateCompany,
  deleteCompany,
  searchCompanies,
  filterCompanies,
  getCompaniesByIndustry,
  getCompanyStats,
  getRecentCompanies,
};
