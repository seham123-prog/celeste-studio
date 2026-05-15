import { Container, Row, Col } from 'react-bootstrap';

export default function About() {
  return (
    <>
      {/* Minimal Header */}
      <section style={{ backgroundColor: 'var(--blush)', padding: '6rem 0', textAlign: 'center' }}>
        <Container>
          <p style={{ letterSpacing: '0.2em', color: 'var(--charcoal)', fontSize: '0.85rem', textTransform: 'uppercase' }}>Our Story</p>
          <h1 style={{ fontSize: '4rem', color: 'var(--charcoal)' }}>Movement with Intention</h1>
        </Container>
      </section>

      {/* Content Section */}
      <section style={{ padding: '5rem 0', backgroundColor: 'var(--cream)' }}>
        <Container>
          <Row className="justify-content-center">
            <Col md={8} className="text-center">
              <h3 style={{ marginBottom: '2rem', color: 'var(--sage)' }}>Welcome to Celeste.</h3>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#555', marginBottom: '2rem' }}>
                Founded in Alexandria by the beauiful girls Seham,Gina and yara with all their love and passion  , Celeste Studio was born out of a desire to create a safe, welcoming space for mindful movement. We believe that Pilates and Yoga are not just workouts, but practices that connect the mind, body, and breath.
              </p>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#555' }}>
                Whether you are stepping onto the mat for the very first time or you are an experienced practitioner, our studio is designed to support your journey. We focus on proper alignment, thoughtful sequencing, and building a supportive community.
              </p>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}