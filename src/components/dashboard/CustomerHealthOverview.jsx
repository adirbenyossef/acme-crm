/**
 * CustomerHealthOverview Component
 * @category: dashboard
 * @purpose: Display customer health scores and at-risk customers
 * @tags: @customer-health @dashboard @analytics @overview
 */

import { useState } from 'react';
import { Card, Row, Col, ProgressBar, Badge, ListGroup, Alert } from 'react-bootstrap';
import {
  getHealthStatistics,
  getAtRiskCustomers,
  getCriticalCustomers,
  getTopHealthyCustomers,
  HEALTH_STATUS_LABELS,
  HEALTH_STATUS_COLORS,
} from '../../services/customerHealthService';

const CustomerHealthOverview = () => {
  const [showDetails, setShowDetails] = useState(false);

  const stats = getHealthStatistics();
  const atRiskCustomers = getAtRiskCustomers(5);
  const criticalCustomers = getCriticalCustomers(5);
  const topHealthy = getTopHealthyCustomers(3);

  // If no contacts, show empty state
  if (stats.total === 0) {
    return (
      <Card className="card-shadow h-100">
        <Card.Header className="bg-white">
          <h5 className="mb-0">Customer Health Overview</h5>
        </Card.Header>
        <Card.Body>
          <div className="text-center text-muted py-5">
            <p>No customer data available yet.</p>
            <small>Add contacts to see their health scores.</small>
          </div>
        </Card.Body>
      </Card>
    );
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 50) return 'warning';
    return 'danger';
  };

  return (
    <Card className="card-shadow h-100">
      <Card.Header className="bg-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Customer Health Overview</h5>
        <button
          className="btn btn-sm btn-outline-primary"
          onClick={() => setShowDetails(!showDetails)}
        >
          {showDetails ? 'Hide Details' : 'Show Details'}
        </button>
      </Card.Header>
      <Card.Body>
        {/* Overall Health Score */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="fw-bold">Average Health Score</span>
            <span className={`badge bg-${getScoreColor(stats.averageScore)} fs-6`}>
              {stats.averageScore}/100
            </span>
          </div>
          <ProgressBar>
            <ProgressBar
              variant="success"
              now={stats.healthyPercentage}
              key={1}
              label={stats.healthyPercentage > 10 ? `${stats.healthyPercentage}%` : ''}
            />
            <ProgressBar
              variant="warning"
              now={stats.atRiskPercentage}
              key={2}
              label={stats.atRiskPercentage > 10 ? `${stats.atRiskPercentage}%` : ''}
            />
            <ProgressBar
              variant="danger"
              now={stats.criticalPercentage}
              key={3}
              label={stats.criticalPercentage > 10 ? `${stats.criticalPercentage}%` : ''}
            />
          </ProgressBar>
          <div className="d-flex justify-content-between mt-2 small text-muted">
            <span>
              <span className="badge bg-success me-1">{stats.healthy}</span> Healthy
            </span>
            <span>
              <span className="badge bg-warning me-1">{stats.atRisk}</span> At Risk
            </span>
            <span>
              <span className="badge bg-danger me-1">{stats.critical}</span> Critical
            </span>
          </div>
        </div>

        {/* Alerts for Critical/At Risk Customers */}
        {criticalCustomers.length > 0 && (
          <Alert variant="danger" className="py-2 mb-3">
            <small>
              <strong>⚠️ {criticalCustomers.length}</strong> customer(s) need immediate attention
            </small>
          </Alert>
        )}

        {atRiskCustomers.length > 0 && !showDetails && (
          <Alert variant="warning" className="py-2 mb-3">
            <small>
              <strong>⚡ {atRiskCustomers.length}</strong> customer(s) are at risk
            </small>
          </Alert>
        )}

        {/* Detailed View */}
        {showDetails && (
          <>
            {/* Top Performing Customers */}
            {topHealthy.length > 0 && (
              <div className="mb-4">
                <h6 className="text-success mb-3">
                  <span className="me-2">✓</span>Top Performing Customers
                </h6>
                <ListGroup variant="flush">
                  {topHealthy.map(customer => (
                    <ListGroup.Item key={customer.contactId} className="px-0 py-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="flex-grow-1">
                          <div className="fw-semibold">{customer.contactName}</div>
                          <small className="text-muted">
                            {customer.metrics.activeDeals} active deal(s), {customer.metrics.wonDeals} won
                          </small>
                        </div>
                        <Badge bg={HEALTH_STATUS_COLORS[customer.status]} className="ms-2">
                          {customer.score}
                        </Badge>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </div>
            )}

            {/* At Risk Customers */}
            {atRiskCustomers.length > 0 && (
              <div className="mb-4">
                <h6 className="text-warning mb-3">
                  <span className="me-2">⚡</span>At Risk Customers
                </h6>
                <ListGroup variant="flush">
                  {atRiskCustomers.map(customer => (
                    <ListGroup.Item key={customer.contactId} className="px-0 py-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="flex-grow-1">
                          <div className="fw-semibold">{customer.contactName}</div>
                          <small className="text-muted">
                            {customer.metrics.daysSinceLastActivity !== Infinity
                              ? `Last activity: ${customer.metrics.daysSinceLastActivity} days ago`
                              : 'No recent activity'}
                          </small>
                        </div>
                        <Badge bg={HEALTH_STATUS_COLORS[customer.status]} className="ms-2">
                          {customer.score}
                        </Badge>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </div>
            )}

            {/* Critical Customers */}
            {criticalCustomers.length > 0 && (
              <div>
                <h6 className="text-danger mb-3">
                  <span className="me-2">⚠️</span>Critical - Immediate Attention Required
                </h6>
                <ListGroup variant="flush">
                  {criticalCustomers.map(customer => (
                    <ListGroup.Item key={customer.contactId} className="px-0 py-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="flex-grow-1">
                          <div className="fw-semibold">{customer.contactName}</div>
                          <small className="text-muted">
                            {customer.metrics.overdueTasks > 0 && (
                              <span className="me-2">
                                {customer.metrics.overdueTasks} overdue task(s)
                              </span>
                            )}
                            {customer.metrics.lostDeals > 0 && (
                              <span>{customer.metrics.lostDeals} lost deal(s)</span>
                            )}
                          </small>
                        </div>
                        <Badge bg={HEALTH_STATUS_COLORS[customer.status]} className="ms-2">
                          {customer.score}
                        </Badge>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </div>
            )}
          </>
        )}

        {/* Summary Stats Grid */}
        {!showDetails && (
          <Row className="g-3 mt-2">
            <Col xs={4}>
              <div className="text-center">
                <div className="fs-4 fw-bold text-success">{stats.healthy}</div>
                <small className="text-muted">Healthy</small>
              </div>
            </Col>
            <Col xs={4}>
              <div className="text-center">
                <div className="fs-4 fw-bold text-warning">{stats.atRisk}</div>
                <small className="text-muted">At Risk</small>
              </div>
            </Col>
            <Col xs={4}>
              <div className="text-center">
                <div className="fs-4 fw-bold text-danger">{stats.critical}</div>
                <small className="text-muted">Critical</small>
              </div>
            </Col>
          </Row>
        )}

        {/* Help Text */}
        <div className="mt-4 pt-3 border-top">
          <small className="text-muted">
            <strong>Health Score Factors:</strong> Active deals, won/lost deals, recent activity, task completion, and contact status.
          </small>
        </div>
      </Card.Body>
    </Card>
  );
};

export default CustomerHealthOverview;
