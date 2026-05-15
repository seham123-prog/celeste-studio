import { Container, Row, Col, Card } from 'react-bootstrap';

export default function Instructors() {
  const team = [
    {
      name: "YARA YASIR",
      role: "Lead Yoga Instructor",
      bio: "With over 500 hours of YTT, Yara specializes in Vinyasa flow and mindful breathing techniques.",
      color: "var(--mist)"
    },
    {
      name: "SEHAM FKHIER",
      role: "Pilates Master",
      bio: "Seham brings 10 years of clinical pilates experience, focusing on core strength and injury recovery.",
      color: "var(--sage)"
    },
    {
      name: "GINA WALID",
      role: "Meditation & Yin Yoga",
      bio: "Gina's classes are a true sanctuary. She guides deep relaxation and flexibility through Yin practices.",
      color: "var(--blush)"
    }
  ];

  return (
    <div style={{ backgroundColor: 'var(--cream)', minHeight: '100vh', padding: '5rem 0' }}>
      <Container>
        <div className="text-center mb-5">
          <p style={{ letterSpacing: '0.2em', color: 'var(--sage)', fontSize: '0.85rem', textTransform: 'uppercase', fontWeight: 600 }}>Meet The Team</p>
          <h1 style={{ color: 'var(--charcoal)', fontSize: '3.5rem' }}>Our Instructors</h1>
          <p style={{ color: '#666', maxWidth: '600px', margin: '1rem auto' }}>
            Our certified instructors are here to guide you through every movement with expertise, patience, and care.
          </p>
        </div>

        <Row className="g-5">
          {team.map((instructor, index) => (
            <Col lg={4} md={6} key={index}>
              <Card style={{ border: 'none', backgroundColor: 'transparent', height: '100%' }}>
                {/* Cute Colored Avatar Square instead of a heavy image */}
                <div style={{ 
                  backgroundColor: instructor.color, 
                  height: '300px', 
                  borderRadius: '0px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <h2 style={{ color: 'white', fontSize: '4rem', opacity: 0.5, margin: 0 }}>
                    {instructor.name.charAt(0)}
                  </h2>
                </div>
                
                <Card.Body style={{ padding: '2rem 0' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.2rem', color: 'var(--charcoal)' }}>
                    {instructor.name}
                  </h3>
                  <p style={{ color: 'var(--dusty)', fontSize: '0.9rem', letterSpacing: '0.05em', marginBottom: '1rem', fontWeight: 500 }}>
                    {instructor.role}
                  </p>
                  <p style={{ color: '#666', lineHeight: '1.6' }}>
                    {instructor.bio}
                  </p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}