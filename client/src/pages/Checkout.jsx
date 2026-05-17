import React, { useState } from 'react';
import { Container, Row, Col, Button, Card, Form } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import { CalendarDays, Clock3, PackageOpen } from 'lucide-react';

export default function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();

  // Read data passed from React Router
  const isPackage = location.state?.isPackage || false;
  const itemTitle = isPackage ? location.state?.packageTitle : (location.state?.className || 'Selected Pilates Class');
  const packageOptions = location.state?.packageOptions || [];
  
  const bookedDate = location.state?.date || '';
  const bookedTime = location.state?.time || '';

  // Form State
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [selectedTier, setSelectedTier] = useState(packageOptions.length > 0 ? packageOptions[0].name : '');

  const handleSubmitPayment = (e) => {
    e.preventDefault();

    if (!name || !age || !email) {
      alert('Please fill out all the fields before confirming.');
      return;
    }

    if (paymentMethod === 'Cash') {
      alert(`Success! ${isPackage ? 'Package' : 'Booking'} Confirmed for ${name}! Please pay at the front desk.`);
      navigate('/'); 
    } else {
      navigate('/confirmation');
    }
  };

  return (
    <>
      <section style={{ backgroundColor: 'var(--blush)', padding: '5rem 0', textAlign: 'center' }}>
        <Container>
          <p style={{ letterSpacing: '0.2rem', color: 'var(--charcoal)', fontSize: '0.85rem', textTransform: 'uppercase' }}>Checkout Process</p>
          <h1 style={{ fontSize: '3.5rem', color: 'var(--charcoal)', fontFamily: 'var(--font-display)' }}>Your Summary</h1>
        </Container>
      </section>

      <main style={{ background: '#FAF1E8', minHeight: '100vh', padding: '5rem 0' }}>
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>

              {/* SUMMARY CARD */}
              <Card style={{ background: '#C2B7AB', border: 'none', borderRadius: '32px', padding: '3rem', marginBottom: '2rem', boxShadow: '0 20px 45px rgba(57,61,59,0.12)' }}>
                <p style={{ letterSpacing: '0.22rem', color: 'rgba(255,255,255,0.85)', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '1.2rem', fontWeight: 600 }}>
                  Review Selection
                </p>
                <h2 style={{ color: 'white', fontFamily: 'var(--font-display)', fontSize: 'clamp(2.8rem, 5vw, 4.5rem)', marginBottom: '1.5rem' }}>
                  {itemTitle}
                </h2>

                <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center', color: 'white', fontSize: '1.05rem' }}>
                  {isPackage ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <PackageOpen size={18} strokeWidth={1.8} />
                      <span>Studio Membership Package</span>
                    </div>
                  ) : (
                    <>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <CalendarDays size={18} strokeWidth={1.8} />
                        <span>{bookedDate}</span>
                      </div>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#F7BECC' }} />
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <Clock3 size={18} strokeWidth={1.8} />
                        <span>{bookedTime}</span>
                      </div>
                    </>
                  )}
                </div>
              </Card>

              {/* FORM CARD */}
              <Card style={{ border: '1px solid rgba(194,183,171,0.2)', padding: '3rem', borderRadius: '32px', background: 'rgba(255,255,255,0.72)', boxShadow: '0 18px 45px rgba(57,61,59,0.08)', backdropFilter: 'blur(10px)' }}>
                <Form onSubmit={handleSubmitPayment}>
                  
                  <h2 style={{ color: '#393D3B', marginBottom: '2.2rem', fontFamily: 'var(--font-display)', fontSize: '2.5rem' }}>
                    Attendee Information
                  </h2>

                  {/* Dynamic Dropdown ONLY shows if they are buying a package */}
                  {isPackage && (
                    <Form.Group className="mb-4">
                      <Form.Label style={{ color: '#393D3B', fontWeight: 500, marginBottom: '0.8rem' }}>Select Package Tier</Form.Label>
                      <Form.Select 
                        value={selectedTier}
                        onChange={(e) => setSelectedTier(e.target.value)}
                        style={{ border: 'none', background: '#FAF1E8', padding: '1rem 1.1rem', borderRadius: '16px', boxShadow: 'none' }}
                      >
                        {packageOptions.map((opt, i) => (
                          <option key={i} value={opt.name}>{opt.name} — {opt.price}</option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  )}

                  <Form.Group className="mb-4">
                    <Form.Label style={{ color: '#393D3B', fontWeight: 500, marginBottom: '0.8rem' }}>Full Name</Form.Label>
                    <Form.Control type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} required style={{ border: 'none', background: '#FAF1E8', padding: '1rem 1.1rem', borderRadius: '16px', boxShadow: 'none' }} />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label style={{ color: '#393D3B', fontWeight: 500, marginBottom: '0.8rem' }}>Age</Form.Label>
                    <Form.Control type="number" placeholder="Enter your age" value={age} onChange={(e) => setAge(e.target.value)} required style={{ border: 'none', background: '#FAF1E8', padding: '1rem 1.1rem', borderRadius: '16px', boxShadow: 'none' }} />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label style={{ color: '#393D3B', fontWeight: 500, marginBottom: '0.8rem' }}>Email Address</Form.Label>
                    <Form.Control type="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ border: 'none', background: '#FAF1E8', padding: '1rem 1.1rem', borderRadius: '16px', boxShadow: 'none' }} />
                  </Form.Group>

                  <h4 style={{ color: '#393D3B', marginBottom: '1rem', marginTop: '2rem', fontWeight: 500 }}>Payment Method</h4>
                  <div style={{ display: 'grid', gap: '1rem', marginBottom: '2.5rem' }}>
                    <label style={{ padding: '1rem 1.2rem', borderRadius: '18px', background: paymentMethod === 'Cash' ? '#F7BECC' : '#FAF1E8', cursor: 'pointer', transition: '0.3s ease', color: '#393D3B' }}>
                      <input type="radio" name="paymentOptions" checked={paymentMethod === 'Cash'} onChange={() => setPaymentMethod('Cash')} style={{ marginRight: '0.8rem' }} />
                      Pay with Cash at Studio
                    </label>
                    <label style={{ padding: '1rem 1.2rem', borderRadius: '18px', background: paymentMethod === 'Visa' ? '#F7BECC' : '#FAF1E8', cursor: 'pointer', transition: '0.3s ease', color: '#393D3B' }}>
                      <input type="radio" name="paymentOptions" checked={paymentMethod === 'Visa'} onChange={() => setPaymentMethod('Visa')} style={{ marginRight: '0.8rem' }} />
                      Pay via Visa / Credit Card
                    </label>
                  </div>

                  <Button type="submit" style={{ background: '#393D3B', border: 'none', width: '100%', padding: '1rem', borderRadius: '999px', fontWeight: 400, fontSize: '1rem' }}>
                    {paymentMethod === 'Visa' ? 'Proceed to Visa Verification' : 'Confirm Cash Booking'}
                  </Button>

                </Form>
              </Card>
            </Col>
          </Row>
        </Container>
      </main>
    </>
  );
}