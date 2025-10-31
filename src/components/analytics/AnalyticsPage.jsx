/**
 * Analytics Page Component
 * @category: analytics
 * @purpose: Analytics dashboard with metrics and reports
 * @tags: @analytics-page @reports @insights
 */

import { Row, Col, Card } from 'react-bootstrap';
import { useCRM } from '../../hooks/useCRM';
import { formatCurrency, formatPercentage } from '../../utils/formatters';
import { DEAL_STAGES } from '../../utils/constants';

const AnalyticsPage = () => {
  const { contacts, companies, deals, tasks, analyticsService } = useCRM();

  const metrics = analyticsService.getDashboardMetrics();
  const salesAnalytics = analyticsService.getSalesAnalytics();
  const pipelineAnalytics = analyticsService.getPipelineAnalytics();

  const wonDeals = deals.filter(d => d.stage === DEAL_STAGES.CLOSED_WON);
  const lostDeals = deals.filter(d => d.stage === DEAL_STAGES.CLOSED_LOST);
  const totalClosed = wonDeals.length + lostDeals.length;

  return (
    <div>
      <h1 className="mb-4">Analytics & Reports</h1>

      <Row className="g-4 mb-4">
        <Col lg={3} md={6}>
          <Card className="card-shadow h-100">
            <Card.Body>
              <h6 className="text-muted mb-2">Total Revenue</h6>
              <h3 className="text-primary">{formatCurrency(salesAnalytics.totalRevenue)}</h3>
              <small className="text-muted">{wonDeals.length} deals won</small>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6}>
          <Card className="card-shadow h-100">
            <Card.Body>
              <h6 className="text-muted mb-2">Pipeline Value</h6>
              <h3 className="text-success">{formatCurrency(pipelineAnalytics.pipelineValue)}</h3>
              <small className="text-muted">{pipelineAnalytics.dealCount} active deals</small>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6}>
          <Card className="card-shadow h-100">
            <Card.Body>
              <h6 className="text-muted mb-2">Win Rate</h6>
              <h3 className="text-info">
                {totalClosed > 0 ? formatPercentage((wonDeals.length / totalClosed) * 100, 1) : '0%'}
              </h3>
              <small className="text-muted">{wonDeals.length} won / {lostDeals.length} lost</small>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6}>
          <Card className="card-shadow h-100">
            <Card.Body>
              <h6 className="text-muted mb-2">Avg Deal Size</h6>
              <h3 className="text-warning">{formatCurrency(salesAnalytics.averageDealSize)}</h3>
              <small className="text-muted">Per closed deal</small>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4 mb-4">
        <Col lg={6}>
          <Card className="card-shadow">
            <Card.Header className="bg-white">
              <h5 className="mb-0">CRM Overview</h5>
            </Card.Header>
            <Card.Body>
              <div className="mb-3 d-flex justify-content-between">
                <span>Total Contacts:</span>
                <strong>{contacts.length}</strong>
              </div>
              <div className="mb-3 d-flex justify-content-between">
                <span>Active Contacts:</span>
                <strong>{metrics.contacts.active}</strong>
              </div>
              <div className="mb-3 d-flex justify-content-between">
                <span>Total Companies:</span>
                <strong>{companies.length}</strong>
              </div>
              <div className="mb-3 d-flex justify-content-between">
                <span>Total Deals:</span>
                <strong>{deals.length}</strong>
              </div>
              <div className="mb-3 d-flex justify-content-between">
                <span>Active Deals:</span>
                <strong>{metrics.deals.active}</strong>
              </div>
              <div className="d-flex justify-content-between">
                <span>Total Tasks:</span>
                <strong>{tasks.length}</strong>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="card-shadow">
            <Card.Header className="bg-white">
              <h5 className="mb-0">Pipeline Distribution</h5>
            </Card.Header>
            <Card.Body>
              {Object.entries(pipelineAnalytics.byStage || {}).map(([stage, data]) => (
                <div key={stage} className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span>{stage.replace(/_/g, ' ').toUpperCase()}</span>
                    <span className="fw-bold">{formatCurrency(data.value)}</span>
                  </div>
                  <div className="text-muted small">
                    {data.count} deals · Weighted: {formatCurrency(data.weightedValue)}
                  </div>
                </div>
              ))}
              {Object.keys(pipelineAnalytics.byStage || {}).length === 0 && (
                <div className="text-center text-muted py-4">
                  No active deals in pipeline
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        <Col lg={12}>
          <Card className="card-shadow">
            <Card.Header className="bg-white">
              <h5 className="mb-0">Task Metrics</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={3}>
                  <div className="text-center">
                    <h4 className="text-secondary">{metrics.tasks.pending}</h4>
                    <small className="text-muted">Pending</small>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="text-center">
                    <h4 className="text-primary">{metrics.tasks.inProgress}</h4>
                    <small className="text-muted">In Progress</small>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="text-center">
                    <h4 className="text-success">{metrics.tasks.completed}</h4>
                    <small className="text-muted">Completed</small>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="text-center">
                    <h4 className="text-danger">{metrics.tasks.overdue}</h4>
                    <small className="text-muted">Overdue</small>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AnalyticsPage;
