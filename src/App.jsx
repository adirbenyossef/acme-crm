/**
 * Main App Component
 * @category: root-component
 * @purpose: Application root with providers and routing
 * @tags: @root-component @routing @providers
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CRMProvider } from './contexts/CRMContext';
import { NotificationProvider } from './contexts/NotificationContext';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './components/dashboard/Dashboard';
import ContactsPage from './components/contacts/ContactsPage';
import CompaniesPage from './components/companies/CompaniesPage';
import DealsPage from './components/deals/DealsPage';
import TasksPage from './components/tasks/TasksPage';
import AnalyticsPage from './components/analytics/AnalyticsPage';
import SettingsPage from './components/settings/SettingsPage';

function App() {
  return (
    <Router>
      <NotificationProvider>
        <CRMProvider>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/contacts" element={<ContactsPage />} />
              <Route path="/companies" element={<CompaniesPage />} />
              <Route path="/deals" element={<DealsPage />} />
              <Route path="/tasks" element={<TasksPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </MainLayout>
        </CRMProvider>
      </NotificationProvider>
    </Router>
  );
}

export default App;
