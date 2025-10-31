/**
 * Export Service
 * @category: services
 * @purpose: Data import and export functionality (CSV, JSON)
 * @tags: @import @export @csv @json
 */

import { downloadFile } from '../utils/helpers';
import { formatDate, formatCurrency } from '../utils/formatters';
import * as storageService from './storageService';

// ==================== CSV EXPORT ====================

/**
 * Converts an array of objects to CSV format
 * @param {Array} data - Array of objects to convert
 * @param {Array} fields - Array of field definitions [{ key, label }]
 * @returns {string} - CSV formatted string
 */
const arrayToCSV = (data, fields) => {
  if (!data || data.length === 0) return '';

  // Create header row
  const headers = fields.map(f => f.label).join(',');

  // Create data rows
  const rows = data.map(item => {
    return fields
      .map(field => {
        let value = item[field.key];

        // Handle different value types
        if (value === null || value === undefined) {
          value = '';
        } else if (Array.isArray(value)) {
          value = value.join('; ');
        } else if (typeof value === 'object') {
          value = JSON.stringify(value);
        } else {
          value = String(value);
        }

        // Escape quotes and wrap in quotes if contains comma or quote
        if (value.includes(',') || value.includes('"') || value.includes('\n')) {
          value = `"${value.replace(/"/g, '""')}"`;
        }

        return value;
      })
      .join(',');
  });

  return [headers, ...rows].join('\n');
};

/**
 * Parses CSV string into array of objects
 * @param {string} csv - CSV string
 * @param {Array} fieldMapping - Array of field keys in order
 * @returns {Array} - Array of objects
 */
const parseCSV = (csv, fieldMapping) => {
  const lines = csv.split('\n').filter(line => line.trim());
  if (lines.length <= 1) return [];

  const data = [];

  // Skip header row (index 0)
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    const values = [];
    let currentValue = '';
    let insideQuotes = false;

    // Parse CSV line handling quoted values
    for (let j = 0; j < line.length; j++) {
      const char = line[j];

      if (char === '"') {
        if (insideQuotes && line[j + 1] === '"') {
          currentValue += '"';
          j++; // Skip next quote
        } else {
          insideQuotes = !insideQuotes;
        }
      } else if (char === ',' && !insideQuotes) {
        values.push(currentValue.trim());
        currentValue = '';
      } else {
        currentValue += char;
      }
    }
    values.push(currentValue.trim()); // Add last value

    // Create object from values
    const item = {};
    fieldMapping.forEach((key, index) => {
      let value = values[index] || '';

      // Try to parse arrays (semicolon-separated)
      if (value.includes(';')) {
        item[key] = value.split(';').map(v => v.trim()).filter(Boolean);
      } else if (value === '') {
        item[key] = null;
      } else {
        item[key] = value;
      }
    });

    data.push(item);
  }

  return data;
};

// ==================== CONTACT EXPORT/IMPORT ====================

export const exportContactsToCSV = (contacts) => {
  const fields = [
    { key: 'firstName', label: 'First Name' },
    { key: 'lastName', label: 'Last Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'title', label: 'Title' },
    { key: 'status', label: 'Status' },
    { key: 'tags', label: 'Tags' },
    { key: 'notes', label: 'Notes' },
    { key: 'createdAt', label: 'Created Date' },
  ];

  const csv = arrayToCSV(contacts, fields);
  downloadFile(csv, `contacts_${Date.now()}.csv`, 'text/csv');
};

export const importContactsFromCSV = (csvString) => {
  const fieldMapping = ['firstName', 'lastName', 'email', 'phone', 'title', 'status', 'tags', 'notes', 'createdAt'];
  return parseCSV(csvString, fieldMapping);
};

// ==================== COMPANY EXPORT/IMPORT ====================

export const exportCompaniesToCSV = (companies) => {
  const fields = [
    { key: 'name', label: 'Company Name' },
    { key: 'industry', label: 'Industry' },
    { key: 'website', label: 'Website' },
    { key: 'phone', label: 'Phone' },
    { key: 'address', label: 'Address' },
    { key: 'city', label: 'City' },
    { key: 'state', label: 'State' },
    { key: 'zipCode', label: 'Zip Code' },
    { key: 'country', label: 'Country' },
    { key: 'employees', label: 'Employees' },
    { key: 'revenue', label: 'Revenue' },
    { key: 'tags', label: 'Tags' },
    { key: 'notes', label: 'Notes' },
  ];

  const csv = arrayToCSV(companies, fields);
  downloadFile(csv, `companies_${Date.now()}.csv`, 'text/csv');
};

export const importCompaniesFromCSV = (csvString) => {
  const fieldMapping = ['name', 'industry', 'website', 'phone', 'address', 'city', 'state', 'zipCode', 'country', 'employees', 'revenue', 'tags', 'notes'];
  return parseCSV(csvString, fieldMapping);
};

// ==================== DEAL EXPORT/IMPORT ====================

export const exportDealsToCSV = (deals) => {
  const fields = [
    { key: 'title', label: 'Deal Title' },
    { key: 'value', label: 'Value' },
    { key: 'currency', label: 'Currency' },
    { key: 'stage', label: 'Stage' },
    { key: 'probability', label: 'Probability (%)' },
    { key: 'expectedCloseDate', label: 'Expected Close Date' },
    { key: 'actualCloseDate', label: 'Actual Close Date' },
    { key: 'tags', label: 'Tags' },
    { key: 'notes', label: 'Notes' },
  ];

  const csv = arrayToCSV(deals, fields);
  downloadFile(csv, `deals_${Date.now()}.csv`, 'text/csv');
};

export const importDealsFromCSV = (csvString) => {
  const fieldMapping = ['title', 'value', 'currency', 'stage', 'probability', 'expectedCloseDate', 'actualCloseDate', 'tags', 'notes'];
  return parseCSV(csvString, fieldMapping);
};

// ==================== TASK EXPORT/IMPORT ====================

export const exportTasksToCSV = (tasks) => {
  const fields = [
    { key: 'title', label: 'Task Title' },
    { key: 'description', label: 'Description' },
    { key: 'priority', label: 'Priority' },
    { key: 'status', label: 'Status' },
    { key: 'dueDate', label: 'Due Date' },
    { key: 'assignedTo', label: 'Assigned To' },
    { key: 'tags', label: 'Tags' },
    { key: 'completedAt', label: 'Completed Date' },
  ];

  const csv = arrayToCSV(tasks, fields);
  downloadFile(csv, `tasks_${Date.now()}.csv`, 'text/csv');
};

export const importTasksFromCSV = (csvString) => {
  const fieldMapping = ['title', 'description', 'priority', 'status', 'dueDate', 'assignedTo', 'tags', 'completedAt'];
  return parseCSV(csvString, fieldMapping);
};

// ==================== JSON EXPORT/IMPORT ====================

export const exportToJSON = (data, filename) => {
  const json = JSON.stringify(data, null, 2);
  downloadFile(json, filename, 'application/json');
};

export const exportContactsToJSON = (contacts) => {
  exportToJSON(contacts, `contacts_${Date.now()}.json`);
};

export const exportCompaniesToJSON = (companies) => {
  exportToJSON(companies, `companies_${Date.now()}.json`);
};

export const exportDealsToJSON = (deals) => {
  exportToJSON(deals, `deals_${Date.now()}.json`);
};

export const exportTasksToJSON = (tasks) => {
  exportToJSON(tasks, `tasks_${Date.now()}.json`);
};

export const importFromJSON = (jsonString) => {
  try {
    return {
      success: true,
      data: JSON.parse(jsonString),
    };
  } catch (error) {
    return {
      success: false,
      error: 'Invalid JSON format',
    };
  }
};

// ==================== FULL BACKUP ====================

export const exportFullBackup = () => {
  const backup = storageService.createBackup();
  exportToJSON(backup, `crm_backup_${Date.now()}.json`);
};

export const importFullBackup = (jsonString, merge = false) => {
  const result = importFromJSON(jsonString);
  if (!result.success) {
    return result;
  }

  const restored = storageService.restoreBackup(result.data, merge);
  return {
    success: restored,
    message: restored ? 'Backup restored successfully' : 'Failed to restore backup',
  };
};

// ==================== REPORT EXPORT ====================

export const exportSalesReport = (salesData) => {
  const fields = [
    { key: 'month', label: 'Month' },
    { key: 'dealsWon', label: 'Deals Won' },
    { key: 'revenue', label: 'Revenue' },
    { key: 'averageDealSize', label: 'Average Deal Size' },
  ];

  // Transform data for export
  const reportData = Object.entries(salesData.dealsByMonth || {}).map(([month, data]) => ({
    month,
    dealsWon: data.count,
    revenue: formatCurrency(data.value),
    averageDealSize: formatCurrency(data.value / data.count),
  }));

  const csv = arrayToCSV(reportData, fields);
  downloadFile(csv, `sales_report_${Date.now()}.csv`, 'text/csv');
};

export const exportActivityReport = (activities) => {
  const fields = [
    { key: 'timestamp', label: 'Date/Time' },
    { key: 'type', label: 'Activity Type' },
    { key: 'entityType', label: 'Entity Type' },
    { key: 'description', label: 'Description' },
    { key: 'user', label: 'User' },
  ];

  // Format activities for export
  const reportData = activities.map(activity => ({
    ...activity,
    timestamp: formatDate(activity.timestamp, 'yyyy-MM-dd HH:mm:ss'),
  }));

  const csv = arrayToCSV(reportData, fields);
  downloadFile(csv, `activity_report_${Date.now()}.csv`, 'text/csv');
};

// ==================== UTILITY FUNCTIONS ====================

export const validateImportData = (data, requiredFields) => {
  const errors = [];

  data.forEach((item, index) => {
    requiredFields.forEach(field => {
      if (!item[field] || item[field] === '') {
        errors.push({
          row: index + 1,
          field,
          message: `${field} is required`,
        });
      }
    });
  });

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const getImportTemplate = (entityType) => {
  const templates = {
    contacts: 'First Name,Last Name,Email,Phone,Title,Status,Tags,Notes\nJohn,Doe,john@example.com,555-0100,Manager,active,vip; important,Sample contact\n',
    companies: 'Company Name,Industry,Website,Phone,Address,City,State,Zip Code,Country,Employees,Revenue,Tags,Notes\nAcme Corp,Technology,https://acme.com,555-0200,123 Main St,New York,NY,10001,United States,50,1000000,client,Sample company\n',
    deals: 'Deal Title,Value,Currency,Stage,Probability (%),Expected Close Date,Actual Close Date,Tags,Notes\nNew Deal,50000,USD,qualified,75,2024-12-31,,hot,Sample deal\n',
    tasks: 'Task Title,Description,Priority,Status,Due Date,Assigned To,Tags,Completed Date\nFollow up,Call customer,high,pending,2024-12-15,John Doe,follow-up,\n',
  };

  return templates[entityType] || '';
};

export const downloadImportTemplate = (entityType) => {
  const template = getImportTemplate(entityType);
  downloadFile(template, `${entityType}_import_template.csv`, 'text/csv');
};

// ==================== EXPORT ====================

export default {
  exportContactsToCSV,
  importContactsFromCSV,
  exportCompaniesToCSV,
  importCompaniesFromCSV,
  exportDealsToCSV,
  importDealsFromCSV,
  exportTasksToCSV,
  importTasksFromCSV,
  exportContactsToJSON,
  exportCompaniesToJSON,
  exportDealsToJSON,
  exportTasksToJSON,
  importFromJSON,
  exportFullBackup,
  importFullBackup,
  exportSalesReport,
  exportActivityReport,
  validateImportData,
  getImportTemplate,
  downloadImportTemplate,
};
