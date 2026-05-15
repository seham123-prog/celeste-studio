import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--charcoal)', color: 'white', padding: '4rem 0 2rem 0', marginTop: 'auto' }}>
      <Container>
        <Row className="gy-4">
          <Col lg={4}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '1rem' }}>Celeste.</h3>
            <p style={{ color: '#aaa', fontSize: '0.95rem', paddingRight: '2rem' }}>
              A sanctuary for movement, breath, and renewal. Join us in Alexandria for pilates and yoga classes designed for every body.
            </p>
          </Col>
          
          <Col lg={4}>
            <h5 style={{ fontFamily: 'var(--font-body)', letterSpacing: '0.1em', marginBottom: '1.5rem', color: 'var(--dusty)' }}>QUICK LINKS</h5>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li><Link to="/about" style={{ color: '#ccc', textDecoration: 'none' }}>Our Story</Link></li>
              <li><Link to="/classes" style={{ color: '#ccc', textDecoration: 'none' }}>Class Schedule</Link></li>
              <li><Link to="/instructors" style={{ color: '#ccc', textDecoration: 'none' }}>Meet the Team</Link></li>
            </ul>
          </Col>

          <Col lg={4}>
            <h5 style={{ fontFamily: 'var(--font-body)', letterSpacing: '0.1em', marginBottom: '1.5rem', color: 'var(--dusty)' }}>VISIT US</h5>
            <p style={{ color: '#ccc', fontSize: '0.95rem', marginBottom: '0.5rem' }}>123 Corniche Road<br/>Alexandria, Egypt</p>
            <p style={{ color: '#ccc', fontSize: '0.95rem' }}>hello@celestestudio.com<br/>+20 123 456 7890</p>
          </Col>
        </Row>
        
        <Row className="mt-5 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <Col className="text-center">
            <p style={{ color: '#777', fontSize: '0.85rem', margin: 0 }}>
              &copy; {new Date().getFullYear()} Celeste Studio. All rights reserved. Built for AASTMT.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}