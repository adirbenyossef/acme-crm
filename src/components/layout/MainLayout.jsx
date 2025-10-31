/**
 * Main Layout Component
 * @category: layout
 * @purpose: Main application layout with header and sidebar
 * @tags: @main-layout @wrapper @container
 */

import { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import { useNotification } from '../../hooks/useNotification';
import { Container } from 'react-bootstrap';

const MainLayout = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { notifications, removeNotification } = useNotification();

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="main-layout">
      <Sidebar collapsed={sidebarCollapsed} />

      <div className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <Header onToggleSidebar={toggleSidebar} />

        <div className="content-wrapper">
          <Container fluid>
            {children}
          </Container>
        </div>
      </div>

      {/* Toast Notifications */}
      <div className="toast-container">
        {notifications.map(notification => (
          <div key={notification.id} className={`toast toast-${notification.type}`}>
            <div className="toast-header">
              <strong className="me-auto">{notification.type.toUpperCase()}</strong>
              <button
                className="toast-close"
                onClick={() => removeNotification(notification.id)}
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <div className="toast-body">
              {notification.message}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MainLayout;
