import React from 'react';
import { Table, Container } from 'react-bootstrap';
import '../styles/Schedule.css';
import image1 from '../assets/image1.jpeg';
import image2 from '../assets/image2.jpeg';
import image3 from '../assets/image3.jpeg';
import image4 from '../assets/image4.jpeg';
import image5 from '../assets/image5.jpeg';

export default function Schedule() {
  const images = [image1, image2, image3, image4, image5];
  const titles = [
    'Air Yoga',
    'Mind & Body Strength',
    'Mat Yoga Vinyasa',
    'Wellness Flow',
    'Reformer Pilates'
  ];

  return (
    <Container style={{ padding: '4rem 0' }}>
      <h2 className="text-center mb-4">Celeste Studio Schedule</h2>

      {/* Horizontal scrollable images with auto-scroll */}
      <div className="schedule-images-wrapper">
        <div className="schedule-images-track">
          {images.map((img, idx) => (
            <div className="schedule-image-box" key={idx}>
              <img src={img} alt={titles[idx]} className="schedule-image" />
              <p className="text-center mt-2">{titles[idx]}</p>
              <button className="book-btn">Book Now</button>
            </div>
          ))}
          {/* Duplicate images for infinite scroll */}
          {images.map((img, idx) => (
            <div className="schedule-image-box" key={`dup-${idx}`}>
              <img src={img} alt={`${titles[idx]} duplicate`} className="schedule-image" />
              <p className="text-center mt-2">{titles[idx]}</p>
              <button className="book-btn">Book Now</button>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule Table */}
      <Table bordered hover className="schedule-table mt-5 text-center">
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
          {['6:00am', '8:00am', '10:00am', '12:00pm', '2:00pm', '4:00pm', '6:00pm', '8:00pm'].map((time, idx) => (
            <tr key={idx}>
              <td className="time-cell">{time}</td>
              <td className="yoga-cell">Mat Yoga</td>
              <td className="flow-cell">Flow Yoga</td>
              <td className="pilates-cell">Reformer Pilates</td>
              <td className="yoga-cell">Air Yoga</td>
              <td className="flow-cell">Wellness Flow</td>
              <td className="pilates-cell">Core Pilates</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}