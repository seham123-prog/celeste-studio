import React, { useState, useEffect } from 'react';
import { Container, Card, Table, Badge, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAllBookings = async () => {
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user'));

      // 1. Frontend Security Check: Are they logged in and are they an Admin?
      if (!token || user?.role !== 'admin') {
        alert('❌ Unauthorized Area. Admin access required.');
        navigate('/');
        return;
      }

      try {
        // 2. Fetch ALL bookings from the Booking Microservice (Port 5002)
        const response = await fetch('http://localhost:5002/api/bookings/all', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        const data = await response.json();

        if (response.ok) {
          setBookings(data);
        } else {
          setError(data.message || 'Failed to fetch bookings.');
        }
      } catch (err) {
        console.error('Fetch Error:', err);
        setError('Could not connect to the server.');
      } finally {
        setLoading(false);
      }
    };

    fetchAllBookings();
  }, [navigate]);

  return (
    <section style={{ backgroundColor: 'var(--cream, #fcfbf8)', minHeight: '100vh', padding: '5rem 0' }}>
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 style={{ color: 'var(--charcoal, #393D3B)', fontWeight: '600' }}>Admin Dashboard</h2>
          <Badge bg="dark" className="p-2" style={{ fontSize: '0.9rem' }}>👑 Master Schedule</Badge>
        </div>

        <Card className="border-0 shadow-sm" style={{ borderRadius: '15px', overflow: 'hidden' }}>
          {loading ? (
            <div className="text-center p-5">
              <Spinner animation="border" variant="secondary" />
              <p className="mt-3 text-muted">Loading studio data...</p>
            </div>
          ) : error ? (
            <div className="text-center p-5 text-danger">
              <h5>{error}</h5>
            </div>
          ) : bookings.length === 0 ? (
            <div className="text-center p-5 text-muted">
              <h5>No bookings found in the database yet.</h5>
            </div>
          ) : (
            <Table hover responsive className="mb-0">
              <thead style={{ backgroundColor: '#f8f9fa' }}>
                <tr>
                  <th className="py-3 px-4">Attendee Name</th>
                  <th className="py-3 px-4">Class</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Time Slot</th>
                  <th className="py-3 px-4">Booking ID</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking._id}>
                    <td className="py-3 px-4 fw-bold">{booking.userName}</td>
                    <td className="py-3 px-4">{booking.className}</td>
                    <td className="py-3 px-4">{booking.date}</td>
                    <td className="py-3 px-4">
                      <Badge bg="secondary" text="light">{booking.time}</Badge>
                    </td>
                    <td className="py-3 px-4 text-muted" style={{ fontSize: '0.85rem' }}>
                      {booking._id.substring(0, 8)}...
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card>
      </Container>
    </section>
  );
}