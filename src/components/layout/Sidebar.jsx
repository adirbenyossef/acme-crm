/**
 * Sidebar Component
 * @category: layout
 * @purpose: Navigation sidebar with menu links
 * @tags: @sidebar @navigation @menu
 */

import { NavLink } from 'react-router-dom';

const Sidebar = ({ collapsed }) => {
  const menuItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/contacts', label: 'Contacts', icon: '👤' },
    { path: '/companies', label: 'Companies', icon: '🏢' },
    { path: '/deals', label: 'Deals', icon: '💰' },
    { path: '/tasks', label: 'Tasks', icon: '✓' },
    { path: '/analytics', label: 'Analytics', icon: '📈' },
    { path: '/settings', label: 'Settings', icon: '⚙️' },
  ];

  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="p-3">
        <h5 className="text-white mb-0">CRM</h5>
      </div>

      <ul className="sidebar-nav">
        {menuItems.map(item => (
          <li key={item.path} className="sidebar-nav-item">
            <NavLink
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `sidebar-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <span className="sidebar-nav-icon">{item.icon}</span>
              <span className="sidebar-nav-text">{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
