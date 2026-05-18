import React, { useState, useEffect } from 'react';
import { Container, Card, Button, Form, Row, Col } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Catch the state passed from your BookingDetails page
  const { className, date, time } = location.state || {
    className: 'Pilates Session',
    date: '',
    time: ''
  };

  const [userName, setUserName] = useState('');

  // Automatically fetch logged-in profile data
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUserName(parsedUser.name || '');
    }
  }, []);

  const handleFinalPaymentSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Retrieve security token (Rubric authentication requirement)
    const token = localStorage.getItem('token');

    if (!token) {
      alert('❌ Access Denied. Please log in to complete your booking!');
      setLoading(false);
      return navigate('/login');
    }

    const bookingData = { userName, className, date, time };

    try {
      // Send reservation request to our Booking microservice on Port 5002
      const response = await fetch('http://localhost:5002/api/bookings/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(bookingData),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message || '🎯 Reservation Saved Securely!');
        navigate('/confirmation'); // Move forward to success page
      } else {
        alert(data.message || 'Booking submission failed.');
      }
    } catch (error) {
      console.error('Booking submission crash:', error);
      alert('❌ Server connection failure. Ensure your Booking Microservice is running on port 5002!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={{ backgroundColor: 'var(--cream)', minHeight: '90vh', padding: '5rem 0' }}>
      <Container style={{ maxWidth: '750px' }}>
        <h2 className="mb-4 text-center" style={{ color: 'var(--charcoal)', fontWeight: '600' }}>Review Your Reservation</h2>
        
        <Row className="g-4">
          {/* Summary Card */}
          <Col md={12}>
            <Card className="border-0 shadow-sm p-4" style={{ borderRadius: '15px' }}>
              <h4 style={{ color: 'var(--charcoal)', fontWeight: '600' }}>Session Details</h4>
              <hr />
              <p><strong>Class:</strong> {className}</p>
              <p><strong>Date:</strong> {date || "No date selected"}</p>
              <p><strong>Time Slot:</strong> {time || "No time selected"}</p>
            </Card>
          </Col>

          {/* Dummy Payment Confirmation Card */}
          <Col md={12}>
            <Card className="border-0 shadow-sm p-4" style={{ borderRadius: '15px' }}>
              <h4 className="mb-3" style={{ color: 'var(--charcoal)', fontWeight: '600' }}>Payment Confirmation</h4>
              
              <Form onSubmit={handleFinalPaymentSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label style={{ fontWeight: '500' }}>Confirm Attendee Name</Form.Label>
                  <Form.Control 
                    type="text" 
                    value={userName} 
                    onChange={(e) => setUserName(e.target.value)} 
                    required 
                  />
                </Form.Group>

                <p className="text-muted small mb-4">
                  * Note: This booking is free under your introductory membership package tier.
                </p>

                <Button 
                  type="submit" 
                  disabled={loading}
                  style={{
                    backgroundColor: 'var(--sage)',
                    border: 'none',
                    width: '100%',
                    padding: '0.9rem',
                    borderRadius: '12px',
                    fontSize: '1.1rem',
                    fontWeight: '500'
                  }}
                >
                  {loading ? 'Processing Securely...' : 'Complete Booking'}
                </Button>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}