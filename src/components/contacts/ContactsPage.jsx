/**
 * Contacts Page Component
 * @category: contacts
 * @purpose: Main contacts page with list and management
 * @tags: @contacts-page @main @list-view
 */

import { useState } from 'react';
import { Row, Col, Card, Button, Table, Form, Modal, Badge } from 'react-bootstrap';
import { useCRM } from '../../hooks/useCRM';
import { useNotification } from '../../hooks/useNotification';
import { formatDate } from '../../utils/formatters';

const ContactsPage = () => {
  const { contacts, createContact, updateContact, deleteContact } = useCRM();
  const { showSuccess, showError } = useNotification();
  const [showModal, setShowModal] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    title: '',
    notes: '',
    tags: [],
    status: 'active',
  });

  const filteredContacts = contacts.filter(contact =>
    `${contact.firstName} ${contact.lastName} ${contact.email}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = editingContact
      ? updateContact(editingContact.id, formData)
      : createContact(formData);

    if (result.success) {
      showSuccess(`Contact ${editingContact ? 'updated' : 'created'} successfully!`);
      handleCloseModal();
    } else {
      showError(Object.values(result.errors).join(', '));
    }
  };

  const handleEdit = (contact) => {
    setEditingContact(contact);
    setFormData(contact);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      const success = deleteContact(id);
      if (success) {
        showSuccess('Contact deleted successfully!');
      } else {
        showError('Failed to delete contact');
      }
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingContact(null);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      title: '',
      notes: '',
      tags: [],
      status: 'active',
    });
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Contacts</h1>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          + New Contact
        </Button>
      </div>

      <Card className="card-shadow">
        <Card.Body>
          <Form.Group className="mb-3">
            <Form.Control
              type="search"
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </Form.Group>

          {filteredContacts.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <h3>📇</h3>
              <p>{searchQuery ? 'No contacts found' : 'No contacts yet. Click "New Contact" to add one!'}</p>
            </div>
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredContacts.map(contact => (
                  <tr key={contact.id}>
                    <td className="fw-bold">{contact.firstName} {contact.lastName}</td>
                    <td>{contact.email}</td>
                    <td>{contact.phone || '—'}</td>
                    <td>{contact.title || '—'}</td>
                    <td>
                      <Badge bg={contact.status === 'active' ? 'success' : 'secondary'}>
                        {contact.status}
                      </Badge>
                    </td>
                    <td>{formatDate(contact.createdAt)}</td>
                    <td>
                      <Button variant="sm" size="sm" className="me-2" onClick={() => handleEdit(contact)}>
                        Edit
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => handleDelete(contact.id)}>
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editingContact ? 'Edit Contact' : 'New Contact'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>First Name *</Form.Label>
                  <Form.Control
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Last Name *</Form.Label>
                  <Form.Control
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Email *</Form.Label>
                  <Form.Control
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Title</Form.Label>
                  <Form.Control
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Notes</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>Cancel</Button>
            <Button variant="primary" type="submit">
              {editingContact ? 'Save Changes' : 'Create Contact'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default ContactsPage;
