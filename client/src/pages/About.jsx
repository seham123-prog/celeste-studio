import { Container, Row, Col } from 'react-bootstrap';
// Make sure the path exactly matches where you saved the photo!
import aboutPhoto from '../assets/about-photo.jpeg';

export default function About() {
  return (
    <>
      {/* Minimal Header */}
      <section style={{ backgroundColor: 'var(--blush)', padding: '6rem 0', textAlign: 'center' }}>
        <Container>
          <p style={{ letterSpacing: '0.2em', color: 'var(--charcoal)', fontSize: '0.85rem', textTransform: 'uppercase', fontWeight: 600 }}>Our Story</p>
          <h1 style={{ fontSize: '4rem', color: 'var(--charcoal)', fontFamily: 'var(--font-display)' }}>Movement with Intention</h1>
        </Container>
      </section>

      {/* Content Section with Background Image */}
      <section 
        style={{ 
          backgroundImage: `url(${aboutPhoto})`,
          backgroundSize: 'cover',
          backgroundPosition: 'bottom center',
          backgroundAttachment: 'fixed', /* This creates the cool scroll effect! */
          padding: '8rem 0',
          position: 'relative'
        }}
      >
        {/* Subtle overlay so the picture isn't too bright behind the text */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(249, 245, 240, 0.2)' }}></div>

        <Container style={{ position: 'relative', zIndex: 1 }}>
          <Row className="justify-content-center">
            <Col lg={8} md={10}>
              
              {/* Frosted Glass Text Card */}
              <div 
                style={{ 
                  background: 'rgba(255, 255, 255, 0.82)', 
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  padding: '4rem 3rem', 
                  borderRadius: '32px',
                  boxShadow: '0 20px 45px rgba(0,0,0,0.08)',
                  textAlign: 'center'
                }}
              >
                <h3 style={{ marginBottom: '1.5rem', color: 'var(--sage)', fontFamily: 'var(--font-display)', fontSize: '2.5rem' }}>
                  Welcome to Celeste.
                </h3>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.9', color: '#555', marginBottom: '1.5rem' }}>
                  Founded in Alexandria by the beautiful girls Seham, Gina and Yara with all their love and passion, Celeste Studio was born out of a desire to create a safe, welcoming space for mindful movement. We believe that Pilates and Yoga are not just workouts, but practices that connect the mind, body, and breath.
                </p>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.9', color: '#555', marginBottom: 0 }}>
                  Whether you are stepping onto the mat for the very first time or you are an experienced practitioner, our studio is designed to support your journey. We focus on proper alignment, thoughtful sequencing, and building a supportive community.
                </p>
              </div>

            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}