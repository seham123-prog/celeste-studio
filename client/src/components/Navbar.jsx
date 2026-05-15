import { Link } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';

export default function Navigation() {
  return (
    <Navbar expand="lg" sticky="top" style={{ backgroundColor: 'var(--cream)', padding: '1rem 0', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
      <Container>
        {/* The Logo */}
        <Navbar.Brand as={Link} to="/" style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 600, color: 'var(--charcoal)' }}>
          Celeste.
        </Navbar.Brand>
        
        {/* The Mobile Hamburger Menu */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        {/* The Links */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto gap-lg-4 gap-2 text-center mt-3 mt-lg-0">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
            <Nav.Link as={Link} to="/instructors">Instructors</Nav.Link> {/* <-- New Link! */}
            <Nav.Link as={Link} to="/classes">Classes</Nav.Link>
            <Nav.Link as={Link} to="/schedule">Schedule</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
          </Nav>
          
          {/* Login / Register Buttons */}
          <Nav className="gap-2 justify-content-center mt-3 mt-lg-0">
            <Link to="/login" className="btn btn-outline-dark" style={{ borderRadius: 0, padding: '0.5rem 1.5rem' }}>
              Log In
            </Link>
            <Link to="/register" className="btn" style={{ background: 'var(--sage)', color: 'white', borderRadius: 0, padding: '0.5rem 1.5rem' }}>
              Join
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}