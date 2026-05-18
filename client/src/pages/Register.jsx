import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Register.css";

export default function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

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

  // 3. Form Submission Handler to communicate with our Backend
  const handleRegister = async (e) => {
    e.preventDefault();

    // Frontend Validation
    if (formData.password.length < 6) {
      alert("Validation Error: Password must be at least 6 characters long.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Validation Error: Passwords do not match. Please try again.");
      return;
    }

    setLoading(true);

    // Bundle data up for the backend
    const userData = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      preferredClass: formData.preferredClass // Sent along in case your database model tracks it!
    };

    try {
      // Sending a POST network request to your Auth Microservice running on port 5001
      const response = await fetch('http://localhost:5001/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (response.ok) {
        alert(`🎉 Welcome to Celeste Studio, ${formData.name}! Your account was created successfully.`);
        navigate('/login'); // Successfully routes you to your brand new Login page!
      } else {
        // Displays custom error messages sent back by your database (like duplicate email checks)
        alert(data.message || 'Registration failed.');
      }
    } catch (error) {
      console.error('Frontend Network Error:', error);
      alert('❌ Could not connect to the backend server. Make sure your Auth Service is running on port 5001!');
    } finally {
      setLoading(false);
    }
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

                  <Button type="submit" className="register-btn" disabled={loading}>
                    {loading ? 'Joining...' : 'Join Now'}
                  </Button>
                </Form>

                <p className="login-text">
                  Already have an account? <Link to="/login">Log In</Link>
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </main>
  );
}