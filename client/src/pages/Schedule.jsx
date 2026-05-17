import React from 'react';
import { Table, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import '../styles/Schedule.css';

import image1 from '../assets/image1.jpeg';
import image2 from '../assets/image2.jpeg';
import image3 from '../assets/image3.jpeg';
import image4 from '../assets/image4.jpeg';
import image5 from '../assets/image5.jpeg';

export default function Schedule() {
  const navigate = useNavigate();

  const images = [image1, image2, image3, image4, image5];

  const titles = [
    'Air Yoga',
    'Mind & Body Stretch',
    'Mat Yoga Vinyasa',
    'Wellness Flow',
    'Reformer Pilates'
  ];

  const times = [
    '6:00am',
    '8:00am',
    '10:00am',
    '12:00pm',
    '2:00pm',
    '4:00pm',
    '6:00pm',
    '8:00pm'
  ];

  const handleBookingClick = (className) => {
    navigate('/booking', {
      state: { className }
    });
  };

  return (
    <main className="schedule-page">
      <Container>
        <h2 className="schedule-title">Celeste Studio Schedule</h2>

        <div className="schedule-images-wrapper">
          <div className="schedule-images-track">
            {[...images, ...images].map((img, idx) => {
              const className = titles[idx % titles.length];

              return (
                <div className="schedule-image-box" key={idx}>
                  <img
                    src={img}
                    alt={className}
                    className="schedule-image"
                  />

                  <p className="schedule-class-title">
                    {className}
                  </p>

                  <button
                    className="book-btn"
                    onClick={() => handleBookingClick(className)}
                  >
                    Book Now
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="schedule-table-wrapper">
          <Table bordered hover responsive className="schedule-table text-center">
            <thead>
              <tr>
                <th>Time</th>
                <th>Monday</th>
                <th>Tuesday</th>
                <th>Wednesday</th>
                <th>Thursday</th>
                <th>Friday</th>
                <th>Saturday</th>
              </tr>
            </thead>

            <tbody>
              {times.map((time, idx) => (
                <tr key={idx}>
                  <td className="time-cell">{time}</td>
                  <td className="yoga-cell">Mat Yoga</td>
                  <td className="flow-cell">Flow Yoga</td>
                  <td className="pilates-cell">Reformer Pilates</td>
                  <td className="air-cell">Air Yoga</td>
                  <td className="wellness-cell">Wellness Flow</td>
                  <td className="core-cell">Core Pilates</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </Container>
    </main>
  );
}