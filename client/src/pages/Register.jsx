import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Register.css";

export default function Register() {
  const navigate = useNavigate();

  // 1. State to hold the form data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    preferredClass: 'Air Yoga'
  });

  // 2. Function to update state when user types
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Form Submission & Validation (Rubric Requirement!)
  const handleRegister = (e) => {
    e.preventDefault();

    // Check if password is long enough
    if (formData.password.length < 6) {
      alert("Validation Error: Password must be at least 6 characters long.");
      return;
    }

    // Check if passwords match
    if (formData.password !== formData.confirmPassword) {
      alert("Validation Error: Passwords do not match. Please try again.");
      return;
    }

    alert(`Welcome to Celeste Studio, ${formData.name}!`);
    navigate('/'); 
  };

  return (
    <main className="register-page">
      <Container fluid className="p-0">
        <Row className="g-0 min-vh-100">
          <Col lg={12}>
            <div className="register-card">
              
              {/* Left Side: Branding */}
              <div className="register-left">
                <p className="register-label">CELESTE STUDIO</p>

                <h1>
                  Begin Your
                  <br />
                  Wellness
                  <br />
                  Journey
                </h1>

                <p className="register-text">
                  Join Celeste Studio and discover mindful movement, calming
                  spaces, and a supportive wellness community.
                </p>

                <div className="register-features">
                  <span>✦ Expert Instructors</span>
                  <span>✦ Luxury Wellness Spaces</span>
                  <span>✦ Beginner Friendly</span>
                </div>
              </div>

              {/* Right Side: Form */}
              <div className="register-right">
                <h2>Create Account</h2>

                <Form onSubmit={handleRegister}>
                  <Form.Group className="mb-3">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Email Address</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="password"
                      placeholder="Create password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  {/* Added Confirm Password for validation */}
                  <Form.Group className="mb-3">
                    <Form.Label>Confirm Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="confirmPassword"
                      placeholder="Repeat password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>Preferred Class</Form.Label>
                    <Form.Select 
                      name="preferredClass" 
                      value={formData.preferredClass} 
                      onChange={handleChange}
                    >
                      <option>Air Yoga</option>
                      <option>Reformer Pilates</option>
                      <option>Mat Yoga Vinyasa</option>
                      <option>Wellness Flow</option>
                      <option>Mind & Body Stretch</option>
                    </Form.Select>
                  </Form.Group>

                  <Button type="submit" className="register-btn">
                    Join Now
                  </Button>
                </Form>

                {/* Changed this to route back to Home since we removed Login */}
                <p className="login-text">
                  Changed your mind? <Link to="/">Return Home</Link>
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </main>
  );
}