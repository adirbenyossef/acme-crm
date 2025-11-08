/**
 * Dashboard Component
 * @category: dashboard
 * @purpose: Main dashboard with metrics and overview
 * @tags: @dashboard-main @metrics @overview
 */

import { Row, Col, Card } from 'react-bootstrap';
import { useCRM } from '../../hooks/useCRM';
import { formatCurrency } from '../../utils/formatters';
import CustomerHealthOverview from './CustomerHealthOverview';

const Dashboard = () => {
  const { contacts, companies, deals, tasks, activities } = useCRM();

  const activeDeals = deals.filter(d => !['closed_won', 'closed_lost'].includes(d.stage));
  const completedTasks = tasks.filter(t => t.status === 'completed');
  const totalDealValue = deals.reduce((sum, d) => sum + (d.value || 0), 0);

  const stats = [
    { label: 'Total Contacts', value: contacts.length, icon: '👤', color: 'primary' },
    { label: 'Companies', value: companies.length, icon: '🏢', color: 'success' },
    { label: 'Active Deals', value: activeDeals.length, icon: '💰', color: 'warning' },
    { label: 'Total Tasks', value: tasks.length, icon: '✓', color: 'info' },
  ];

  return (
    <div>
      <h1 className="mb-4">Dashboard</h1>

      <Row className="g-4 mb-4">
        {stats.map((stat, index) => (
          <Col key={index} xs={12} sm={6} lg={3}>
            <Card className="h-100 card-shadow">
              <Card.Body>
                <div className="d-flex align-items-center">
                  <div className={`stats-card-icon bg-${stat.color} text-white me-3`}>
                    {stat.icon}
                  </div>
                  <div>
                    <div className="stats-card-label">{stat.label}</div>
                    <div className="stats-card-value">{stat.value}</div>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="g-4 mb-4">
        <Col lg={12}>
          <CustomerHealthOverview />
        </Col>
      </Row>

      <Row className="g-4">
        <Col lg={8}>
          <Card className="card-shadow">
            <Card.Header className="bg-white">
              <h5 className="mb-0">Recent Activity</h5>
            </Card.Header>
            <Card.Body>
              {activities.length === 0 ? (
                <div className="text-center text-muted py-5">
                  <p>No activities yet. Start by creating contacts, deals, or tasks!</p>
                </div>
              ) : (
                <ul className="activity-feed">
                  {activities.slice(0, 10).map(activity => (
                    <li key={activity.id} className="activity-item">
                      <div className="activity-icon bg-primary text-white">
                        📋
                      </div>
                      <div className="activity-content">
                        <div className="activity-description">{activity.description}</div>
                        <div className="activity-time">
                          {new Date(activity.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="card-shadow mb-4">
            <Card.Header className="bg-white">
              <h5 className="mb-0">Pipeline Value</h5>
            </Card.Header>
            <Card.Body>
              <div className="text-center py-3">
                <h2 className="text-primary mb-1">{formatCurrency(totalDealValue)}</h2>
                <p className="text-muted mb-0">Total Value</p>
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <span>Active Deals:</span>
                <strong>{activeDeals.length}</strong>
              </div>
              <div className="d-flex justify-content-between mt-2">
                <span>Completed Tasks:</span>
                <strong>{completedTasks.length}</strong>
              </div>
            </Card.Body>
          </Card>

          <Card className="card-shadow">
            <Card.Header className="bg-white">
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <a href="/contacts" className="btn btn-outline-primary">
                  + New Contact
                </a>
                <a href="/deals" className="btn btn-outline-success">
                  + New Deal
                </a>
                <a href="/tasks" className="btn btn-outline-info">
                  + New Task
                </a>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
