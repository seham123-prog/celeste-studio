// Classes.jsx
import React from "react";
import { motion } from "framer-motion";
import "../styles/Classes.css";

// Images
import airYogaImg from "../assets/aerial-room.png";
import reformerPilatesImg from "../assets/pilates-room.png";
import matYogaImg from "../assets/yoga-room.png";

const classesData = [
  {
    name: "Air Yoga",
    image: airYogaImg,
    benefits: [
      "Improves flexibility",
      "Enhances core strength",
      "Relieves stress",
    ],
  },
  {
    name: "Reformer Pilates",
    image: reformerPilatesImg,
    benefits: [
      "Strengthens muscles",
      "Improves posture",
      "Boosts endurance",
    ],
  },
  {
    name: "Mat Yoga Vinyasa",
    image: matYogaImg,
    benefits: [
      "Increases flexibility",
      "Promotes mindfulness",
      "Improves balance",
    ],
  },
  {
    name: "Wellness Flow",
    image: airYogaImg, // placeholder
    benefits: [
      "Boosts energy",
      "Encourages relaxation",
      "Supports body alignment",
    ],
  },
  {
    name: "Mind & Body Stretch",
    image: reformerPilatesImg, // placeholder
    benefits: [
      "Relieves tension",
      "Enhances flexibility",
      "Promotes mind-body connection",
    ],
  },
];

const Classes = () => {
  return (
    <main style={{ padding: "2rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "3rem" }}>Our Classes</h1>

      <div className="classes-container">
        {classesData.map((cls, index) => (
          <motion.div
            className="class-card"
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <img src={cls.image} alt={cls.name} className="class-image" />
            <div className="class-info">
              <h2>{cls.name}</h2>
              <ul>
                {cls.benefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  );
};

export default Classes;