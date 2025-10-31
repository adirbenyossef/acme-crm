/**
 * Application Constants
 * @category: utilities
 * @purpose: Centralized constants and configuration values
 * @tags: @constants @config @enums
 */

// ==================== LOCAL STORAGE KEYS ====================
export const STORAGE_KEYS = {
  CONTACTS: 'crm_contacts',
  COMPANIES: 'crm_companies',
  DEALS: 'crm_deals',
  TASKS: 'crm_tasks',
  ACTIVITIES: 'crm_activities',
  TAGS: 'crm_tags',
  SETTINGS: 'crm_settings',
};

// ==================== DEAL STAGES ====================
export const DEAL_STAGES = {
  LEAD: 'lead',
  QUALIFIED: 'qualified',
  PROPOSAL: 'proposal',
  NEGOTIATION: 'negotiation',
  CLOSED_WON: 'closed_won',
  CLOSED_LOST: 'closed_lost',
};

export const DEAL_STAGE_LABELS = {
  [DEAL_STAGES.LEAD]: 'Lead',
  [DEAL_STAGES.QUALIFIED]: 'Qualified',
  [DEAL_STAGES.PROPOSAL]: 'Proposal',
  [DEAL_STAGES.NEGOTIATION]: 'Negotiation',
  [DEAL_STAGES.CLOSED_WON]: 'Closed Won',
  [DEAL_STAGES.CLOSED_LOST]: 'Closed Lost',
};

export const DEAL_STAGE_COLORS = {
  [DEAL_STAGES.LEAD]: 'secondary',
  [DEAL_STAGES.QUALIFIED]: 'info',
  [DEAL_STAGES.PROPOSAL]: 'primary',
  [DEAL_STAGES.NEGOTIATION]: 'warning',
  [DEAL_STAGES.CLOSED_WON]: 'success',
  [DEAL_STAGES.CLOSED_LOST]: 'danger',
};

// ==================== TASK PRIORITIES ====================
export const TASK_PRIORITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent',
};

export const TASK_PRIORITY_LABELS = {
  [TASK_PRIORITIES.LOW]: 'Low',
  [TASK_PRIORITIES.MEDIUM]: 'Medium',
  [TASK_PRIORITIES.HIGH]: 'High',
  [TASK_PRIORITIES.URGENT]: 'Urgent',
};

export const TASK_PRIORITY_COLORS = {
  [TASK_PRIORITIES.LOW]: 'secondary',
  [TASK_PRIORITIES.MEDIUM]: 'info',
  [TASK_PRIORITIES.HIGH]: 'warning',
  [TASK_PRIORITIES.URGENT]: 'danger',
};

// ==================== TASK STATUS ====================
export const TASK_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const TASK_STATUS_LABELS = {
  [TASK_STATUS.PENDING]: 'Pending',
  [TASK_STATUS.IN_PROGRESS]: 'In Progress',
  [TASK_STATUS.COMPLETED]: 'Completed',
  [TASK_STATUS.CANCELLED]: 'Cancelled',
};

export const TASK_STATUS_COLORS = {
  [TASK_STATUS.PENDING]: 'secondary',
  [TASK_STATUS.IN_PROGRESS]: 'primary',
  [TASK_STATUS.COMPLETED]: 'success',
  [TASK_STATUS.CANCELLED]: 'danger',
};

// ==================== CONTACT STATUS ====================
export const CONTACT_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
};

// ==================== ACTIVITY TYPES ====================
export const ACTIVITY_TYPES = {
  CONTACT_CREATED: 'contact_created',
  CONTACT_UPDATED: 'contact_updated',
  CONTACT_DELETED: 'contact_deleted',
  COMPANY_CREATED: 'company_created',
  COMPANY_UPDATED: 'company_updated',
  COMPANY_DELETED: 'company_deleted',
  DEAL_CREATED: 'deal_created',
  DEAL_UPDATED: 'deal_updated',
  DEAL_STAGE_CHANGED: 'deal_stage_changed',
  DEAL_CLOSED: 'deal_closed',
  TASK_CREATED: 'task_created',
  TASK_UPDATED: 'task_updated',
  TASK_COMPLETED: 'task_completed',
  TASK_DELETED: 'task_deleted',
  DATA_IMPORTED: 'data_imported',
  DATA_EXPORTED: 'data_exported',
};

export const ACTIVITY_TYPE_LABELS = {
  [ACTIVITY_TYPES.CONTACT_CREATED]: 'Contact Created',
  [ACTIVITY_TYPES.CONTACT_UPDATED]: 'Contact Updated',
  [ACTIVITY_TYPES.CONTACT_DELETED]: 'Contact Deleted',
  [ACTIVITY_TYPES.COMPANY_CREATED]: 'Company Created',
  [ACTIVITY_TYPES.COMPANY_UPDATED]: 'Company Updated',
  [ACTIVITY_TYPES.COMPANY_DELETED]: 'Company Deleted',
  [ACTIVITY_TYPES.DEAL_CREATED]: 'Deal Created',
  [ACTIVITY_TYPES.DEAL_UPDATED]: 'Deal Updated',
  [ACTIVITY_TYPES.DEAL_STAGE_CHANGED]: 'Deal Stage Changed',
  [ACTIVITY_TYPES.DEAL_CLOSED]: 'Deal Closed',
  [ACTIVITY_TYPES.TASK_CREATED]: 'Task Created',
  [ACTIVITY_TYPES.TASK_UPDATED]: 'Task Updated',
  [ACTIVITY_TYPES.TASK_COMPLETED]: 'Task Completed',
  [ACTIVITY_TYPES.TASK_DELETED]: 'Task Deleted',
  [ACTIVITY_TYPES.DATA_IMPORTED]: 'Data Imported',
  [ACTIVITY_TYPES.DATA_EXPORTED]: 'Data Exported',
};

// ==================== ENTITY TYPES ====================
export const ENTITY_TYPES = {
  CONTACT: 'contact',
  COMPANY: 'company',
  DEAL: 'deal',
  TASK: 'task',
};

// ==================== PAGINATION ====================
export const DEFAULT_PAGE_SIZE = 20;
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

// ==================== CURRENCIES ====================
export const CURRENCIES = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
};

export const DEFAULT_CURRENCY = 'USD';

// ==================== DATE FORMATS ====================
export const DATE_FORMATS = {
  DISPLAY: 'MMM d, yyyy',
  DISPLAY_WITH_TIME: 'MMM d, yyyy h:mm a',
  INPUT: 'yyyy-MM-dd',
  ISO: "yyyy-MM-dd'T'HH:mm:ss.SSSxxx",
};

// ==================== VALIDATION RULES ====================
export const VALIDATION_RULES = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[\d\s\-\+\(\)]+$/,
  URL_REGEX: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
  MIN_NAME_LENGTH: 2,
  MAX_NAME_LENGTH: 100,
  MAX_NOTES_LENGTH: 5000,
  MAX_DESCRIPTION_LENGTH: 2000,
};

// ==================== INDUSTRIES ====================
export const INDUSTRIES = [
  'Technology',
  'Healthcare',
  'Finance',
  'Education',
  'Retail',
  'Manufacturing',
  'Real Estate',
  'Hospitality',
  'Transportation',
  'Media & Entertainment',
  'Telecommunications',
  'Energy',
  'Construction',
  'Agriculture',
  'Legal Services',
  'Consulting',
  'Non-Profit',
  'Other',
];

// ==================== COUNTRIES ====================
export const COUNTRIES = [
  'United States',
  'Canada',
  'United Kingdom',
  'Germany',
  'France',
  'Spain',
  'Italy',
  'Australia',
  'Japan',
  'China',
  'India',
  'Brazil',
  'Mexico',
  'Other',
];

// ==================== TAG COLORS ====================
export const TAG_COLORS = [
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'light',
  'dark',
];

// ==================== DEFAULT SETTINGS ====================
export const DEFAULT_SETTINGS = {
  theme: 'light',
  currency: DEFAULT_CURRENCY,
  dateFormat: DATE_FORMATS.DISPLAY,
  pageSize: DEFAULT_PAGE_SIZE,
  showWelcome: true,
  compactView: false,
};

// ==================== SORT OPTIONS ====================
export const SORT_OPTIONS = {
  NAME_ASC: 'name_asc',
  NAME_DESC: 'name_desc',
  DATE_ASC: 'date_asc',
  DATE_DESC: 'date_desc',
  VALUE_ASC: 'value_asc',
  VALUE_DESC: 'value_desc',
};

export const SORT_LABELS = {
  [SORT_OPTIONS.NAME_ASC]: 'Name (A-Z)',
  [SORT_OPTIONS.NAME_DESC]: 'Name (Z-A)',
  [SORT_OPTIONS.DATE_ASC]: 'Date (Oldest First)',
  [SORT_OPTIONS.DATE_DESC]: 'Date (Newest First)',
  [SORT_OPTIONS.VALUE_ASC]: 'Value (Low to High)',
  [SORT_OPTIONS.VALUE_DESC]: 'Value (High to Low)',
};

// ==================== ROUTES ====================
export const ROUTES = {
  HOME: '/',
  CONTACTS: '/contacts',
  COMPANIES: '/companies',
  DEALS: '/deals',
  TASKS: '/tasks',
  ANALYTICS: '/analytics',
  SETTINGS: '/settings',
};
