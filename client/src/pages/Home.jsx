import { Link } from 'react-router-dom';
import { Container, Row, Col, Button } from 'react-bootstrap';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section style={{ background: 'var(--charcoal)', color: 'white', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <Container>
          <Row className="align-items-center">
            <Col md={7}>
              <p style={{ letterSpacing: '0.3em', color: 'var(--dusty)', fontSize: '0.85rem' }}>PILATES · YOGA · WELLNESS</p>
              <h1 style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', lineHeight: 1.05, marginBottom: '1.5rem' }}>
                Find Your<br /><em>Celeste</em>
              </h1>
              <p style={{ color: '#aaa', maxWidth: 480, marginBottom: '2rem', fontSize: '1.1rem' }}>
                A sanctuary for movement, breath, and renewal. Join us for pilates and yoga classes designed for every body.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Button as={Link} to="/classes" style={{ background: 'var(--sage)', border: 'none', padding: '0.8rem 2rem', borderRadius: 0 }}>
                  Explore Classes
                </Button>
                <Button as={Link} to="/register" variant="outline-light" style={{ padding: '0.8rem 2rem', borderRadius: 0 }}>
                  Join Now
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section style={{ background: 'var(--cream)', padding: '5rem 0' }}>
        <Container>
          <Row className="text-center mb-5">
            <Col><h2>Why Celeste Studio?</h2></Col>
          </Row>
          <Row className="g-4">
            {[
              { icon: '🧘', title: 'Expert Instructors', desc: 'Certified yoga & pilates teachers with years of experience.' },
              { icon: '🌿', title: 'All Levels Welcome', desc: 'From beginners to advanced, we have a class for you.' },
              { icon: '✨', title: 'Mindful Community', desc: 'Join a warm, supportive community focused on wellbeing.' }
            ].map((f, i) => (
              <Col md={4} key={i}>
                <div style={{ textAlign: 'center', padding: '2rem', background: 'white', borderTop: '3px solid var(--sage)', height: '100%' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{f.icon}</div>
                  <h4>{f.title}</h4>
                  <p style={{ color: '#666', fontSize: '0.95rem' }}>{f.desc}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
}