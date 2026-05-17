import React, { useState } from 'react';
import { Container, Row, Col, Button, Card, Form } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';

export default function BookingDetails() {
    const navigate = useNavigate();
    const location = useLocation();

    // Catch the class name passed from Schedule.jsx
    const classNamePassed = location.state?.className || 'Pilates Session';

    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');

    // Available timeslots
    const timeslots = [
        '06:00 AM',
        '08:00 AM',
        '10:00 AM',
        '12:00 PM',
        '02:00 PM',
        '04:00 PM',
        '06:00 PM',
        '08:00 PM'
    ];

    const handleNextStep = (e) => {
        e.preventDefault();

        if (!selectedDate || !selectedTime) {
            alert("Please select both a date and a time slot before moving forward.");
            return;
        }

        // Pass everything to Checkout page
        navigate('/checkout', {
            state: {
                className: classNamePassed,
                date: selectedDate,
                time: selectedTime
            }
        });
    };

    return (
        <>
            {/* Header */}
            <section
                style={{
                    backgroundColor: 'var(--blush)',
                    padding: '5rem 0',
                    textAlign: 'center'
                }}
            >
                <Container>
                    <p
                        style={{
                            letterSpacing: '0.2rem',
                            color: 'var(--charcoal)',
                            fontSize: '0.85rem',
                            textTransform: 'uppercase'
                        }}
                    >
                        Reserve Your Spot
                    </p>

                    <h1
                        style={{
                            fontSize: '3.5rem',
                            color: 'var(--charcoal)'
                        }}
                    >
                        {classNamePassed}
                    </h1>
                </Container>
            </section>

            {/* Body */}
            <section
                style={{
                    padding: '5rem 0',
                    backgroundColor: 'var(--cream)',
                    minHeight: '60vh'
                }}
            >
                <Container>
                    <Row className="justify-content-center">
                        <Col md={8} lg={6}>
                            <Card
                                style={{
                                    border: 'none',
                                    padding: '2.5rem',
                                    borderRadius: '15px',
                                    backgroundColor: '#fff',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                                }}
                            >
                                <Form onSubmit={handleNextStep}>

                                    {/* Date */}
                                    <Form.Group className="mb-4">
                                        <Form.Label
                                            style={{
                                                color: 'var(--charcoal)',
                                                fontWeight: '600'
                                            }}
                                        >
                                            Choose Date
                                        </Form.Label>

                                        <Form.Control
                                            type="date"
                                            value={selectedDate}
                                            onChange={(e) => setSelectedDate(e.target.value)}
                                            style={{
                                                borderColor: 'var(--sage)',
                                                padding: '0.9rem',
                                                borderRadius: '12px'
                                            }}
                                            required
                                        />
                                    </Form.Group>

                                    {/* Time Slots */}
                                    <Form.Group className="mb-4">
                                        <Form.Label
                                            style={{
                                                color: 'var(--charcoal)',
                                                fontWeight: '600'
                                            }}
                                        >
                                            Available Time Slots
                                        </Form.Label>

                                        <div className="d-flex flex-wrap gap-2">
                                            {timeslots.map((time) => (
                                                <Button
                                                    key={time}
                                                    type="button"
                                                    variant={selectedTime === time ? 'dark' : 'outline-dark'}
                                                    onClick={() => setSelectedTime(time)}
                                                    style={{
                                                        backgroundColor:
                                                            selectedTime === time
                                                                ? 'var(--charcoal)'
                                                                : 'transparent',

                                                        borderColor: 'var(--charcoal)',

                                                        color:
                                                            selectedTime === time
                                                                ? '#fff'
                                                                : 'var(--charcoal)',

                                                        padding: '0.75rem 1.3rem',
                                                        borderRadius: '12px',
                                                        transition: 'all 0.25s ease',
                                                        fontWeight: '400'
                                                    }}

                                                    onMouseEnter={(e) => {
                                                        if (selectedTime !== time) {
                                                            e.currentTarget.style.backgroundColor = '#F7BECC';
                                                            e.currentTarget.style.borderColor = '#F7BECC';
                                                            e.currentTarget.style.color = '#393D3B';
                                                            e.currentTarget.style.transform = 'translateY(-3px)';
                                                            e.currentTarget.style.boxShadow =
                                                                '0 8px 18px rgba(247,190,204,0.35)';
                                                        }
                                                    }}

                                                    onMouseLeave={(e) => {
                                                        if (selectedTime !== time) {
                                                            e.currentTarget.style.backgroundColor = 'transparent';
                                                            e.currentTarget.style.borderColor = 'var(--charcoal)';
                                                            e.currentTarget.style.color = 'var(--charcoal)';
                                                            e.currentTarget.style.transform = 'translateY(0)';
                                                            e.currentTarget.style.boxShadow = 'none';
                                                        }
                                                    }}
                                                >
                                                    {time}
                                                </Button>
                                            ))}
                                        </div>
                                    </Form.Group>

                                    {/* Submit */}
                                    <Button
                                        type="submit"
                                        style={{
                                            backgroundColor: 'var(--sage)',
                                            border: 'none',
                                            width: '100%',
                                            padding: '1rem',
                                            marginTop: '1rem',
                                            fontSize: '1.05rem',
                                            borderRadius: '14px',
                                            transition: 'all 0.3s ease'
                                        }}

                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                            e.currentTarget.style.boxShadow =
                                                '0 10px 20px rgba(146,165,129,0.35)';
                                        }}

                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = 'none';
                                        }}
                                    >
                                        Proceed to Details
                                    </Button>

                                </Form>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>
        </>
    );
}