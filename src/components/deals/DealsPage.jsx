/**
 * Deals Page Component - Pipeline with Kanban Board
 * @category: deals
 * @purpose: Deal management with kanban board
 * @tags: @deals-page @pipeline @kanban
 */

import { useState } from 'react';
import { Row, Col, Card, Button, Badge, Modal, Form } from 'react-bootstrap';
import { useCRM } from '../../hooks/useCRM';
import { useNotification } from '../../hooks/useNotification';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { DEAL_STAGES, DEAL_STAGE_LABELS, DEAL_STAGE_COLORS } from '../../utils/constants';

const DealsPage = () => {
  const { deals, contacts, createDeal, updateDeal, deleteDeal } = useCRM();
  const { showSuccess, showError } = useNotification();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    value: '',
    currency: 'USD',
    stage: 'lead',
    contactId: '',
    probability: '50',
    expectedCloseDate: '',
    notes: '',
  });

  const stages = [
    DEAL_STAGES.LEAD,
    DEAL_STAGES.QUALIFIED,
    DEAL_STAGES.PROPOSAL,
    DEAL_STAGES.NEGOTIATION,
    DEAL_STAGES.CLOSED_WON,
    DEAL_STAGES.CLOSED_LOST,
  ];

  const getDealsByStage = (stage) => deals.filter(d => d.stage === stage);

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = editing ? updateDeal(editing.id, formData) : createDeal(formData);
    if (result.success) {
      showSuccess(`Deal ${editing ? 'updated' : 'created'} successfully!`);
      handleClose();
    } else {
      showError(Object.values(result.errors).join(', '));
    }
  };

  const handleEdit = (deal) => {
    setEditing(deal);
    setFormData(deal);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this deal?')) {
      deleteDeal(id) ? showSuccess('Deal deleted!') : showError('Failed to delete');
    }
  };

  const handleClose = () => {
    setShowModal(false);
    setEditing(null);
    setFormData({ title: '', value: '', currency: 'USD', stage: 'lead', contactId: '', probability: '50', expectedCloseDate: '', notes: '' });
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Deals Pipeline</h1>
        <Button variant="primary" onClick={() => setShowModal(true)}>+ New Deal</Button>
      </div>

      <div className="kanban-board">
        {stages.map(stage => {
          const stageDeals = getDealsByStage(stage);
          const stageValue = stageDeals.reduce((sum, d) => sum + d.value, 0);

          return (
            <div key={stage} className="kanban-column">
              <div className="kanban-column-header">
                <div>
                  <Badge bg={DEAL_STAGE_COLORS[stage]}>{DEAL_STAGE_LABELS[stage]}</Badge>
                  <span className="ms-2">({stageDeals.length})</span>
                </div>
                <small className="text-muted">{formatCurrency(stageValue)}</small>
              </div>
              <div className="kanban-cards">
                {stageDeals.map(deal => {
                  const contact = contacts.find(c => c.id === deal.contactId);
                  return (
                    <Card key={deal.id} className="kanban-card">
                      <div className="fw-bold mb-2">{deal.title}</div>
                      <div className="text-success fw-bold mb-2">{formatCurrency(deal.value)}</div>
                      {contact && (
                        <div className="text-muted small mb-2">
                          👤 {contact.firstName} {contact.lastName}
                        </div>
                      )}
                      {deal.expectedCloseDate && (
                        <div className="text-muted small mb-2">
                          📅 {formatDate(deal.expectedCloseDate)}
                        </div>
                      )}
                      <div className="d-flex gap-2 mt-2">
                        <Button size="sm" variant="outline-primary" onClick={() => handleEdit(deal)}>Edit</Button>
                        <Button size="sm" variant="outline-danger" onClick={() => handleDelete(deal.id)}>Delete</Button>
                      </div>
                    </Card>
                  );
                })}
                {stageDeals.length === 0 && (
                  <div className="text-center text-muted py-3">No deals</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <Modal show={showModal} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editing ? 'Edit Deal' : 'New Deal'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Deal Title *</Form.Label>
                  <Form.Control required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Value *</Form.Label>
                  <Form.Control type="number" required value={formData.value} onChange={(e) => setFormData({ ...formData, value: e.target.value })} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Stage *</Form.Label>
                  <Form.Select value={formData.stage} onChange={(e) => setFormData({ ...formData, stage: e.target.value })}>
                    {stages.map(stage => (
                      <option key={stage} value={stage}>{DEAL_STAGE_LABELS[stage]}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Contact *</Form.Label>
                  <Form.Select required value={formData.contactId} onChange={(e) => setFormData({ ...formData, contactId: e.target.value })}>
                    <option value="">Select contact...</option>
                    {contacts.map(contact => (
                      <option key={contact.id} value={contact.id}>
                        {contact.firstName} {contact.lastName}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Probability (%)</Form.Label>
                  <Form.Control type="number" min="0" max="100" value={formData.probability} onChange={(e) => setFormData({ ...formData, probability: e.target.value })} />
                </Form.Group>
              </Col>
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Expected Close Date</Form.Label>
                  <Form.Control type="date" value={formData.expectedCloseDate} onChange={(e) => setFormData({ ...formData, expectedCloseDate: e.target.value })} />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Notes</Form.Label>
                  <Form.Control as="textarea" rows={3} value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} />
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Cancel</Button>
            <Button variant="primary" type="submit">{editing ? 'Save Changes' : 'Create Deal'}</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default DealsPage;
