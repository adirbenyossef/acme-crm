/**
 * CRM Context
 * @category: contexts
 * @purpose: Global CRM state management and CRUD operations
 * @tags: @global-state @crm-data @crud-operations
 */

import { createContext, useState, useCallback, useEffect } from 'react';
import * as contactService from '../services/contactService';
import * as companyService from '../services/companyService';
import * as dealService from '../services/dealService';
import * as taskService from '../services/taskService';
import * as activityService from '../services/activityService';
import * as analyticsService from '../services/analyticsService';

export const CRMContext = createContext(null);

export const CRMProvider = ({ children }) => {
  // State
  const [contacts, setContacts] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [deals, setDeals] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load data on mount
  useEffect(() => {
    refreshAll();
  }, []);

  // Refresh functions
  const refreshContacts = useCallback(() => {
    setContacts(contactService.getAllContacts());
  }, []);

  const refreshCompanies = useCallback(() => {
    setCompanies(companyService.getAllCompanies());
  }, []);

  const refreshDeals = useCallback(() => {
    setDeals(dealService.getAllDeals());
  }, []);

  const refreshTasks = useCallback(() => {
    setTasks(taskService.getAllTasks());
  }, []);

  const refreshActivities = useCallback(() => {
    setActivities(activityService.getRecentActivities(50));
  }, []);

  const refreshAll = useCallback(() => {
    refreshContacts();
    refreshCompanies();
    refreshDeals();
    refreshTasks();
    refreshActivities();
  }, [refreshContacts, refreshCompanies, refreshDeals, refreshTasks, refreshActivities]);

  // Contact operations
  const createContact = useCallback((data) => {
    const result = contactService.createContact(data);
    if (result.success) {
      refreshContacts();
      activityService.logContactCreated(result.data.id, `${result.data.firstName} ${result.data.lastName}`);
      refreshActivities();
    }
    return result;
  }, [refreshContacts, refreshActivities]);

  const updateContact = useCallback((id, data) => {
    const result = contactService.updateContact(id, data);
    if (result.success) {
      refreshContacts();
      activityService.logContactUpdated(result.data.id, `${result.data.firstName} ${result.data.lastName}`);
      refreshActivities();
    }
    return result;
  }, [refreshContacts, refreshActivities]);

  const deleteContact = useCallback((id) => {
    const contact = contactService.getContactById(id);
    const success = contactService.deleteContact(id);
    if (success && contact) {
      refreshContacts();
      activityService.logContactDeleted(id, `${contact.firstName} ${contact.lastName}`);
      refreshActivities();
    }
    return success;
  }, [refreshContacts, refreshActivities]);

  // Company operations
  const createCompany = useCallback((data) => {
    const result = companyService.createCompany(data);
    if (result.success) {
      refreshCompanies();
      activityService.logCompanyCreated(result.data.id, result.data.name);
      refreshActivities();
    }
    return result;
  }, [refreshCompanies, refreshActivities]);

  const updateCompany = useCallback((id, data) => {
    const result = companyService.updateCompany(id, data);
    if (result.success) {
      refreshCompanies();
      activityService.logCompanyUpdated(result.data.id, result.data.name);
      refreshActivities();
    }
    return result;
  }, [refreshCompanies, refreshActivities]);

  const deleteCompany = useCallback((id) => {
    const company = companyService.getCompanyById(id);
    const success = companyService.deleteCompany(id);
    if (success && company) {
      refreshCompanies();
    }
    return success;
  }, [refreshCompanies]);

  // Deal operations
  const createDeal = useCallback((data) => {
    const result = dealService.createDeal(data);
    if (result.success) {
      refreshDeals();
      activityService.logDealCreated(result.data.id, result.data.title);
      refreshActivities();
    }
    return result;
  }, [refreshDeals, refreshActivities]);

  const updateDeal = useCallback((id, data) => {
    const existing = dealService.getDealById(id);
    const result = dealService.updateDeal(id, data);
    if (result.success) {
      refreshDeals();
      if (result.stageChanged && existing) {
        activityService.logDealStageChanged(id, result.data.title, existing.stage, result.data.stage);
      } else {
        activityService.logDealUpdated(id, result.data.title);
      }
      refreshActivities();
    }
    return result;
  }, [refreshDeals, refreshActivities]);

  const deleteDeal = useCallback((id) => {
    const success = dealService.deleteDeal(id);
    if (success) {
      refreshDeals();
    }
    return success;
  }, [refreshDeals]);

  // Task operations
  const createTask = useCallback((data) => {
    const result = taskService.createTask(data);
    if (result.success) {
      refreshTasks();
      activityService.logTaskCreated(result.data.id, result.data.title);
      refreshActivities();
    }
    return result;
  }, [refreshTasks, refreshActivities]);

  const updateTask = useCallback((id, data) => {
    const result = taskService.updateTask(id, data);
    if (result.success) {
      refreshTasks();
      if (data.status === 'completed') {
        activityService.logTaskCompleted(id, result.data.title);
        refreshActivities();
      }
    }
    return result;
  }, [refreshTasks, refreshActivities]);

  const deleteTask = useCallback((id) => {
    const success = taskService.deleteTask(id);
    if (success) {
      refreshTasks();
    }
    return success;
  }, [refreshTasks]);

  const toggleTaskStatus = useCallback((id) => {
    const result = taskService.toggleTaskStatus(id);
    if (result.success) {
      refreshTasks();
      if (result.data.status === 'completed') {
        activityService.logTaskCompleted(id, result.data.title);
        refreshActivities();
      }
    }
    return result;
  }, [refreshTasks, refreshActivities]);

  // Analytics
  const getDashboardMetrics = useCallback(() => {
    return analyticsService.getDashboardMetrics();
  }, []);

  const value = {
    // State
    contacts,
    companies,
    deals,
    tasks,
    activities,
    loading,
    setLoading,

    // Refresh functions
    refreshContacts,
    refreshCompanies,
    refreshDeals,
    refreshTasks,
    refreshActivities,
    refreshAll,

    // Contact operations
    createContact,
    updateContact,
    deleteContact,

    // Company operations
    createCompany,
    updateCompany,
    deleteCompany,

    // Deal operations
    createDeal,
    updateDeal,
    deleteDeal,

    // Task operations
    createTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,

    // Analytics
    getDashboardMetrics,

    // Services (for direct access if needed)
    contactService,
    companyService,
    dealService,
    taskService,
    activityService,
    analyticsService,
  };

  return <CRMContext.Provider value={value}>{children}</CRMContext.Provider>;
};

export default CRMContext;
