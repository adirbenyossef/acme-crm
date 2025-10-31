/**
 * Tasks Page Component
 * @category: tasks
 * @purpose: Task management page
 * @tags: @tasks-page @main @list-view
 */

import { useState } from 'react';
import { Card, Button, Table, Modal, Form, Row, Col, Badge } from 'react-bootstrap';
import { useCRM } from '../../hooks/useCRM';
import { useNotification } from '../../hooks/useNotification';
import { formatDate } from '../../utils/formatters';
import { TASK_PRIORITIES, TASK_PRIORITY_LABELS, TASK_PRIORITY_COLORS, TASK_STATUS, TASK_STATUS_LABELS, TASK_STATUS_COLORS } from '../../utils/constants';

const TasksPage = () => {
  const { tasks, createTask, updateTask, deleteTask, toggleTaskStatus } = useCRM();
  const { showSuccess, showError } = useNotification();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'pending',
    dueDate: '',
    assignedTo: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = editing ? updateTask(editing.id, formData) : createTask(formData);
    if (result.success) {
      showSuccess(`Task ${editing ? 'updated' : 'created'} successfully!`);
      handleClose();
    } else {
      showError(Object.values(result.errors).join(', '));
    }
  };

  const handleEdit = (task) => {
    setEditing(task);
    setFormData(task);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this task?')) {
      deleteTask(id) ? showSuccess('Task deleted!') : showError('Failed to delete');
    }
  };

  const handleToggle = (id) => {
    const result = toggleTaskStatus(id);
    if (result.success) {
      showSuccess(result.data.status === 'completed' ? 'Task completed!' : 'Task reopened!');
    }
  };

  const handleClose = () => {
    setShowModal(false);
    setEditing(null);
    setFormData({ title: '', description: '', priority: 'medium', status: 'pending', dueDate: '', assignedTo: '' });
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Tasks</h1>
        <Button variant="primary" onClick={() => setShowModal(true)}>+ New Task</Button>
      </div>

      <Card className="card-shadow">
        <Card.Body>
          {tasks.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <h3>✓</h3>
              <p>No tasks yet. Click "New Task" to add one!</p>
            </div>
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th style={{ width: '40px' }}>Done</th>
                  <th>Task</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Due Date</th>
                  <th>Assigned To</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map(task => (
                  <tr key={task.id}>
                    <td>
                      <input type="checkbox" checked={task.status === 'completed'} onChange={() => handleToggle(task.id)} />
                    </td>
                    <td className={task.status === 'completed' ? 'text-decoration-line-through' : ''}>{task.title}</td>
                    <td>
                      <Badge bg={TASK_PRIORITY_COLORS[task.priority]}>
                        {TASK_PRIORITY_LABELS[task.priority]}
                      </Badge>
                    </td>
                    <td>
                      <Badge bg={TASK_STATUS_COLORS[task.status]}>
                        {TASK_STATUS_LABELS[task.status]}
                      </Badge>
                    </td>
                    <td>{task.dueDate ? formatDate(task.dueDate) : '—'}</td>
                    <td>{task.assignedTo || '—'}</td>
                    <td>
                      <Button size="sm" className="me-2" onClick={() => handleEdit(task)}>Edit</Button>
                      <Button size="sm" variant="danger" onClick={() => handleDelete(task.id)}>Delete</Button>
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
          <Modal.Title>{editing ? 'Edit Task' : 'New Task'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Task Title *</Form.Label>
                  <Form.Control required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Priority *</Form.Label>
                  <Form.Select value={formData.priority} onChange={(e) => setFormData({ ...formData, priority: e.target.value })}>
                    {Object.values(TASK_PRIORITIES).map(priority => (
                      <option key={priority} value={priority}>{TASK_PRIORITY_LABELS[priority]}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Status *</Form.Label>
                  <Form.Select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                    {Object.values(TASK_STATUS).map(status => (
                      <option key={status} value={status}>{TASK_STATUS_LABELS[status]}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Due Date</Form.Label>
                  <Form.Control type="date" value={formData.dueDate} onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Assigned To</Form.Label>
                  <Form.Control value={formData.assignedTo} onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })} />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Description</Form.Label>
                  <Form.Control as="textarea" rows={4} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Cancel</Button>
            <Button variant="primary" type="submit">{editing ? 'Save Changes' : 'Create Task'}</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default TasksPage;
