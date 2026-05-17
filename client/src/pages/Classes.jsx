// Classes.jsx
import React from "react";
import { motion } from "framer-motion";
import "../styles/Classes.css";

// Images
import airYogaImg from "../assets/aerial-room.png";
import reformerPilatesImg from "../assets/pilates-room.png";
import matYogaImg from "../assets/yoga-room.png";
import wellnessImg from "../assets/wellness.png";
import stretchImg from "../assets/stretch.png";

const classesData = [
  {
    name: "Air Yoga",
    image: airYogaImg,
    duration: "60 mins",
    level: "Intermediate",
    category: "Mind & Body",
    description:
      "A calming aerial practice designed to improve flexibility, posture, and full-body control while reducing stress.",
    benefits: [
      "Improves flexibility",
      "Enhances core strength",
      "Relieves stress",
    ],
  },
  {
    name: "Reformer Pilates",
    image: reformerPilatesImg,
    duration: "50 mins",
    level: "All Levels",
    category: "Strength",
    description:
      "A controlled reformer-based workout focused on alignment, endurance, and mindful movement.",
    benefits: [
      "Strengthens muscles",
      "Improves posture",
      "Boosts endurance",
    ],
  },
  {
    name: "Mat Yoga Vinyasa",
    image: matYogaImg,
    duration: "45 mins",
    level: "Beginner Friendly",
    category: "Flow",
    description:
      "A smooth flowing yoga session combining breathwork and movement to improve balance and focus.",
    benefits: [
      "Increases flexibility",
      "Promotes mindfulness",
      "Improves balance",
    ],
  },
  {
    name: "Wellness Flow",
    image: wellnessImg,
    duration: "55 mins",
    level: "All Levels",
    category: "Wellness",
    description:
      "A restorative class blending gentle movement, stretching, and relaxation techniques.",
    benefits: [
      "Boosts energy",
      "Encourages relaxation",
      "Supports body alignment",
    ],
  },
  {
    name: "Mind & Body Stretch",
    image: stretchImg,
    duration: "40 mins",
    level: "Beginner",
    category: "Recovery",
    description:
      "A guided stretching session focused on mobility, tension release, and body awareness.",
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
      <h1 style={{ textAlign: "center", marginBottom: "3rem" }}>
        Our Classes
      </h1>

      <div className="classes-container">
        {classesData.map((cls, index) => (
          <motion.div
            className="class-card"
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            <img src={cls.image} alt={cls.name} className="class-image" />

            <div className="class-info">
              <div className="class-meta">
                <span>{cls.category}</span>
                <span>{cls.duration}</span>
                <span>{cls.level}</span>
              </div>

              <h2>{cls.name}</h2>

              <p className="class-description">{cls.description}</p>

              <ul>
                {cls.benefits.map((benefit, i) => (
                  <li key={i}>{benefit}</li>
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