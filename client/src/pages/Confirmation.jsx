import React, { useState } from 'react';
import { Container, Row, Col, Button, Card, Form } from 'react-bootstrap';

export default function Confirmation() {
    // For testing, let's simulate checking if it's Visa or Cash. 
    // Change this to 'cash' to see how the cash view looks instantly!
    const [paymentMethod] = useState('visa'); 
    const [isVerified, setIsVerified] = useState(false);
    const [otp, setOtp] = useState('');

    const handleOtpSubmit = (e) => {
        e.preventDefault();
        if (otp.length === 4) {
            setIsVerified(true);
        } else {
            alert("Please enter a valid 4-digit OTP code.");
        }
    };

    return (
        <>
            {/* Header matches Celeste's aesthetic */}
            <section style={{ backgroundColor: 'var(--blush)', padding: '5rem 0', textAlign: 'center' }}>
                <Container>
                    <p style={{ letterSpacing: '0.2rem', color: 'var(--charcoal)', fontSize: '0.85rem', textTransform: 'uppercase' }}>
                        {paymentMethod === 'visa' && !isVerified ? 'Security Verification' : 'Booking Confirmed'}
                    </p>
                    <h1 style={{ fontSize: '3.5rem', color: 'var(--charcoal)' }}>
                        {paymentMethod === 'visa' && !isVerified ? 'Enter OTP' : 'You are All Set!'}
                    </h1>
                </Container>
            </section>

            {/* Main Content Area */}
            <section style={{ padding: '5rem 0', backgroundColor: 'var(--cream)', minHeight: '60vh' }}>
                <Container>
                    <Row className="justify-content-center">
                        <Col md={8} lg={5}>
                            <Card style={{ border: 'none', padding: '2.5rem', borderRadius: '15px', backgroundColor: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} className="text-center">
                                
                                {/* CASE 1: Requires Visa OTP Verification */}
                                {paymentMethod === 'visa' && !isVerified ? (
                                    <Form onSubmit={handleOtpSubmit}>
                                        <div className="mb-4">
                                            <p style={{ color: '#666', fontSize: '1rem' }}>
                                                We sent a 4-digit verification code to your phone to secure your payment.
                                            </p>
                                        </div>
                                        
                                        <Form.Group className="mb-4">
                                            <Form.Control 
                                                type="text" 
                                                maxLength="4"
                                                placeholder="- - - -" 
                                                value={otp}
                                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                                                style={{ 
                                                    textAlign: 'center', 
                                                    fontSize: '2rem', 
                                                    letterSpacing: '1rem', 
                                                    borderColor: 'var(--sage)',
                                                    borderRadius: '10px'
                                                }} 
                                            />
                                        </Form.Group>

                                        <Button 
                                            type="submit"
                                            style={{ backgroundColor: 'var(--charcoal)', border: 'none', width: '100%', padding: '0.85rem' }}
                                        >
                                            Confirm & Pay
                                        </Button>
                                    </Form>
                                ) : (
                                    /* CASE 2: Success Screen (For Cash or Verified Visa) */
                                    <div>
                                        <div style={{ fontSize: '4rem', color: 'var(--sage)', marginBottom: '1rem' }}>✓</div>
                                        <h3 style={{ color: 'var(--charcoal)', marginBottom: '1.5rem' }}>Thank You!</h3>
                                        <p style={{ color: '#555', lineHeight: '1.6' }}>
                                            Your session has been successfully booked at <strong>Celeste</strong>. A confirmation email with your class pass and studio guidelines has been sent.
                                        </p>
                                        
                                        <hr style={{ margin: '2rem 0', borderColor: 'var(--blush)' }} />
                                        
                                        {/* Dynamic Notice based on choice */}
                                        {paymentMethod === 'cash' ? (
                                            <p style={{ fontSize: '0.9rem', color: '#777', fontStyle: 'italic' }}>
                                                *Please arrive 10 minutes early to complete your cash payment at the front desk.
                                            </p>
                                        ) : (
                                            <p style={{ fontSize: '0.9rem', color: 'var(--sage)', fontWeight: '600' }}>
                                                Payment successful via Visa.
                                            </p>
                                        )}

                                        <Button 
                                            href="/home"
                                            style={{ backgroundColor: 'var(--sage)', border: 'none', width: '100%', padding: '0.85rem', marginTop: '1.5rem' }}
                                        >
                                            Back to Home
                                        </Button>
                                    </div>
                                )}

                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>
        </>
    );
}