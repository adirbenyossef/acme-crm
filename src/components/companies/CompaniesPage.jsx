/**
 * Companies Page Component
 * @category: companies
 * @purpose: Company management page
 * @tags: @companies-page @main @list-view
 */

import { useState } from 'react';
import { Card, Button, Table, Modal, Form, Row, Col, Badge } from 'react-bootstrap';
import { useCRM } from '../../hooks/useCRM';
import { useNotification } from '../../hooks/useNotification';
import { formatDate, formatCurrency } from '../../utils/formatters';

const CompaniesPage = () => {
  const { companies, createCompany, updateCompany, deleteCompany } = useCRM();
  const { showSuccess, showError } = useNotification();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    industry: '',
    website: '',
    phone: '',
    city: '',
    country: '',
    employees: '',
    revenue: '',
    notes: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = editing ? updateCompany(editing.id, formData) : createCompany(formData);
    if (result.success) {
      showSuccess(`Company ${editing ? 'updated' : 'created'} successfully!`);
      handleClose();
    } else {
      showError(Object.values(result.errors).join(', '));
    }
  };

  const handleEdit = (company) => {
    setEditing(company);
    setFormData(company);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this company?')) {
      deleteCompany(id) ? showSuccess('Company deleted!') : showError('Failed to delete');
    }
  };

  const handleClose = () => {
    setShowModal(false);
    setEditing(null);
    setFormData({ name: '', industry: '', website: '', phone: '', city: '', country: '', employees: '', revenue: '', notes: '' });
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Companies</h1>
        <Button variant="primary" onClick={() => setShowModal(true)}>+ New Company</Button>
      </div>

      <Card className="card-shadow">
        <Card.Body>
          {companies.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <h3>🏢</h3>
              <p>No companies yet. Click "New Company" to add one!</p>
            </div>
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Company Name</th>
                  <th>Industry</th>
                  <th>Location</th>
                  <th>Employees</th>
                  <th>Revenue</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {companies.map(company => (
                  <tr key={company.id}>
                    <td className="fw-bold">{company.name}</td>
                    <td>{company.industry || '—'}</td>
                    <td>{[company.city, company.country].filter(Boolean).join(', ') || '—'}</td>
                    <td>{company.employees || '—'}</td>
                    <td>{company.revenue ? formatCurrency(company.revenue) : '—'}</td>
                    <td>{formatDate(company.createdAt)}</td>
                    <td>
                      <Button size="sm" className="me-2" onClick={() => handleEdit(company)}>Edit</Button>
                      <Button size="sm" variant="danger" onClick={() => handleDelete(company.id)}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editing ? 'Edit Company' : 'New Company'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Company Name *</Form.Label>
                  <Form.Control required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Industry</Form.Label>
                  <Form.Control value={formData.industry} onChange={(e) => setFormData({ ...formData, industry: e.target.value })} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Website</Form.Label>
                  <Form.Control value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>City</Form.Label>
                  <Form.Control value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Country</Form.Label>
                  <Form.Control value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Employees</Form.Label>
                  <Form.Control type="number" value={formData.employees} onChange={(e) => setFormData({ ...formData, employees: e.target.value })} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Revenue</Form.Label>
                  <Form.Control type="number" value={formData.revenue} onChange={(e) => setFormData({ ...formData, revenue: e.target.value })} />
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
            <Button variant="primary" type="submit">{editing ? 'Save Changes' : 'Create Company'}</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default CompaniesPage;
