import { Link } from 'react-router-dom';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { BadgeCheck, Leaf, HeartHandshake } from 'lucide-react';
import homeImg from '../assets/home.png';
import '../styles/Home.css';

export default function Home() {
  const features = [
    {
      icon: <BadgeCheck size={28} strokeWidth={1.5} color="#C2B7AB" />,
      title: 'Expert Instructors',
      desc: 'Certified yoga and pilates teachers guiding every class with care, technique, and mindful attention.'
    },
    {
      icon: <Leaf size={28} strokeWidth={1.5} color="#C2B7AB" />,
      title: 'Luxury Wellness Spaces',
      desc: 'Soft interiors, calming light, and peaceful studio rooms designed to help you reset and reconnect.'
    },
    {
      icon: <HeartHandshake size={28} strokeWidth={1.5} color="#C2B7AB" />,
      title: 'Mindful Community',
      desc: 'A warm and supportive environment where movement, balance, and wellbeing feel personal.'
    }
  ];

  return (
    <>
      <section
        className="home-hero"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(${homeImg})`
        }}
      >
        <Container>
          <Row className="align-items-center">
            <Col md={7}>
              <p className="hero-label">PILATES · YOGA · WELLNESS</p>

              <h1 className="hero-title">
                Find Your
                <br />
                <em>Celeste</em>
              </h1>

              <p className="hero-text">
                A sanctuary for movement, breath, and renewal. Join us for
                pilates and yoga classes designed for every body.
              </p>

              <div className="d-flex gap-3 flex-wrap">
                <Button as={Link} to="/classes" className="hero-btn-primary">
                  Explore Classes
                </Button>

                <Button as={Link} to="/register" variant="outline-light" className="hero-btn-secondary">
                  Join Now
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="features-section">
        <div className="features-bg-word">WELLNESS</div>

        <Container className="features-content">
          <Row className="mb-5 align-items-end">
            <Col md={6}>
              <p className="features-label">WHY CELESTE</p>

              <h2 className="features-title">
                More than a studio.
                <br />
                A calmer ritual.
              </h2>
            </Col>

            <Col md={5} className="ms-auto">
              <p className="features-intro">
                Celeste brings together thoughtful movement, soft interiors,
                and expert guidance to create a wellness experience that feels
                personal, grounded, and beautifully intentional.
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            {features.map((feature, i) => (
              <Col md={4} key={i}>
                <div className="feature-card">
                  <div className="feature-icon">{feature.icon}</div>

                  <h4>{feature.title}</h4>

                  <p>{feature.desc}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
}