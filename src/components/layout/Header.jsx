/**
 * Header Component
 * @category: layout
 * @purpose: Top navigation header with branding and actions
 * @tags: @header @navigation @branding
 */

import { Navbar, Container, Button } from 'react-bootstrap';

const Header = ({ onToggleSidebar }) => {
  return (
    <Navbar bg="white" className="header border-bottom">
      <Container fluid>
        <Button variant="link" onClick={onToggleSidebar} className="me-3">
          ☰
        </Button>
        <Navbar.Brand href="/" className="fw-bold">
          CRM Application
        </Navbar.Brand>
        <div className="ms-auto d-flex align-items-center gap-3">
          <span className="text-muted small">Welcome!</span>
        </div>
      </Container>
    </Navbar>
  );
};

export default Header;
