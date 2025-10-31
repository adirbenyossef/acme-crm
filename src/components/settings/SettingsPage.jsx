/**
 * Settings Page Component
 * @category: settings
 * @purpose: Settings and data management
 * @tags: @settings-page @data-management @import-export
 */

import { Card, Row, Col, Button, Form } from 'react-bootstrap';
import { useCRM } from '../../hooks/useCRM';
import { useNotification } from '../../hooks/useNotification';
import * as exportService from '../../services/exportService';
import * as storageService from '../../services/storageService';

const SettingsPage = () => {
  const { contacts, companies, deals, tasks, refreshAll } = useCRM();
  const { showSuccess, showError, showWarning } = useNotification();

  const handleExportContacts = () => {
    exportService.exportContactsToCSV(contacts);
    showSuccess('Contacts exported successfully!');
  };

  const handleExportCompanies = () => {
    exportService.exportCompaniesToCSV(companies);
    showSuccess('Companies exported successfully!');
  };

  const handleExportDeals = () => {
    exportService.exportDealsToCSV(deals);
    showSuccess('Deals exported successfully!');
  };

  const handleExportTasks = () => {
    exportService.exportTasksToCSV(tasks);
    showSuccess('Tasks exported successfully!');
  };

  const handleExportAll = () => {
    exportService.exportFullBackup();
    showSuccess('Full backup exported successfully!');
  };

  const handleImport = (type, event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result;
        if (type === 'backup') {
          const result = exportService.importFullBackup(content, false);
          if (result.success) {
            refreshAll();
            showSuccess('Data imported successfully!');
          } else {
            showError('Failed to import data');
          }
        } else {
          // CSV import logic would go here
          showWarning('CSV import coming soon!');
        }
      } catch (error) {
        showError('Error reading file: ' + error.message);
      }
    };
    reader.readAsText(file);
  };

  const handleClearAll = () => {
    if (window.confirm('⚠️ WARNING: This will delete ALL your CRM data! Are you absolutely sure?')) {
      if (window.confirm('This action cannot be undone. Export a backup first if needed. Continue?')) {
        storageService.clearAllData();
        refreshAll();
        showSuccess('All data cleared successfully');
      }
    }
  };

  const stats = storageService.getStorageStats();
  const storageSize = storageService.getStorageSize();

  return (
    <div>
      <h1 className="mb-4">Settings</h1>

      <Row className="g-4">
        <Col lg={6}>
          <Card className="card-shadow">
            <Card.Header className="bg-white">
              <h5 className="mb-0">Export Data</h5>
            </Card.Header>
            <Card.Body>
              <p className="text-muted mb-3">Export your data to CSV or JSON format</p>
              <div className="d-grid gap-2">
                <Button variant="outline-primary" onClick={handleExportContacts}>
                  Export Contacts ({contacts.length})
                </Button>
                <Button variant="outline-primary" onClick={handleExportCompanies}>
                  Export Companies ({companies.length})
                </Button>
                <Button variant="outline-primary" onClick={handleExportDeals}>
                  Export Deals ({deals.length})
                </Button>
                <Button variant="outline-primary" onClick={handleExportTasks}>
                  Export Tasks ({tasks.length})
                </Button>
                <hr />
                <Button variant="primary" onClick={handleExportAll}>
                  📦 Export Full Backup (All Data)
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="card-shadow">
            <Card.Header className="bg-white">
              <h5 className="mb-0">Import Data</h5>
            </Card.Header>
            <Card.Body>
              <p className="text-muted mb-3">Import data from backup files</p>
              <Form.Group className="mb-3">
                <Form.Label>Import Full Backup (JSON)</Form.Label>
                <Form.Control
                  type="file"
                  accept=".json"
                  onChange={(e) => handleImport('backup', e)}
                />
                <Form.Text className="text-muted">
                  Import a complete backup file (*.json)
                </Form.Text>
              </Form.Group>
              <hr />
              <div className="alert alert-info">
                <strong>Note:</strong> Importing will replace all existing data. Export a backup first!
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="card-shadow">
            <Card.Header className="bg-white">
              <h5 className="mb-0">Storage Statistics</h5>
            </Card.Header>
            <Card.Body>
              <div className="mb-3 d-flex justify-content-between">
                <span>Total Contacts:</span>
                <strong>{stats.contacts}</strong>
              </div>
              <div className="mb-3 d-flex justify-content-between">
                <span>Total Companies:</span>
                <strong>{stats.companies}</strong>
              </div>
              <div className="mb-3 d-flex justify-content-between">
                <span>Total Deals:</span>
                <strong>{stats.deals}</strong>
              </div>
              <div className="mb-3 d-flex justify-content-between">
                <span>Total Tasks:</span>
                <strong>{stats.tasks}</strong>
              </div>
              <div className="mb-3 d-flex justify-content-between">
                <span>Activities Logged:</span>
                <strong>{stats.activities}</strong>
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <span>Approximate Storage Size:</span>
                <strong>{(storageSize / 1024).toFixed(2)} KB</strong>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="card-shadow border-danger">
            <Card.Header className="bg-danger text-white">
              <h5 className="mb-0">⚠️ Danger Zone</h5>
            </Card.Header>
            <Card.Body>
              <p className="text-danger mb-3">
                <strong>Warning:</strong> These actions are permanent and cannot be undone!
              </p>
              <Button variant="danger" className="w-100" onClick={handleClearAll}>
                🗑️ Clear All Data
              </Button>
              <small className="text-muted d-block mt-2">
                This will permanently delete all contacts, companies, deals, tasks, and activities.
              </small>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={12}>
          <Card className="card-shadow">
            <Card.Header className="bg-white">
              <h5 className="mb-0">About This Application</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <h6 className="mb-3">Features</h6>
                  <ul>
                    <li>Contact Management</li>
                    <li>Company Profiles</li>
                    <li>Sales Pipeline (Kanban Board)</li>
                    <li>Task Management</li>
                    <li>Analytics & Reports</li>
                    <li>Data Import/Export</li>
                  </ul>
                </Col>
                <Col md={6}>
                  <h6 className="mb-3">Technology Stack</h6>
                  <ul>
                    <li>React 18 with Hooks</li>
                    <li>Vite (Build Tool)</li>
                    <li>Bootstrap 5 & React Bootstrap</li>
                    <li>React Router v6</li>
                    <li>Local Storage (Data Persistence)</li>
                    <li>date-fns (Date Formatting)</li>
                  </ul>
                </Col>
              </Row>
              <hr />
              <p className="text-muted mb-0">
                <strong>Version:</strong> 1.0.0 | <strong>Data Storage:</strong> Browser Local Storage
              </p>
              <small className="text-muted">
                All your data is stored locally in your browser. No data is sent to any server.
                Remember to export backups regularly!
              </small>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default SettingsPage;
