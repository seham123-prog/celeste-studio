import React from "react";
import "../styles/Packages.css";
import { useNavigate } from "react-router-dom";

export default function Packages() {
  const navigate = useNavigate();
  const packages = [
    {
      type: "Semi-Private Classes",
      subtitle: "For a maximum of 2 students",
      items: [
        {
          name: "Single Class Pass",
          price: "500 EGP",
          expiry: "Valid for 7 days",
        },
        {
          name: "4 Classes Package",
          price: "1800 EGP",
          expiry: "Expires in 1 month",
        },
        {
          name: "8 Classes Package",
          price: "3200 EGP",
          expiry: "Expires in 1 month",
        },
      ],
      notes: [
        "Maximum of 2 students per session.",
        "Both students must attend the same session.",
        "Pre-booking is required for all sessions.",
        "Packages are non-refundable once purchased.",
        "Please cancel at least 3 hours before class.",
      ],
    },
    {
      type: "Private Classes",
      subtitle: "One-on-one personalized sessions",
      items: [
        {
          name: "Single Class Pass",
          price: "600 EGP",
          expiry: "Valid for 7 days",
        },
        {
          name: "4 Classes Package",
          price: "2200 EGP",
          expiry: "Expires in 1 month",
        },
        {
          name: "8 Classes Package",
          price: "4000 EGP",
          expiry: "Expires in 1 month",
        },
      ],
      notes: [
        "Private class for 1 student only.",
        "Sessions must be pre-booked in advance.",
        "Packages are non-refundable once purchased.",
        "Please cancel at least 3 hours before class.",
        "Late cancellations will count as attended.",
      ],
    },
  ];

  return (
    <main className="packages-page">
      <p className="packages-label">CELESTE STUDIO</p>
      <h1 className="packages-title">Our Packages</h1>

      <div className="packages-grid">
        {packages.map((pkg, index) => (
          <div className="package-card" key={index}>
            <div className="package-header">
              <h2>{pkg.type}</h2>
              <p>{pkg.subtitle}</p>
            </div>

            <div className="package-list">
              {pkg.items.map((item, i) => (
                <div className="package-item" key={i}>
                  <div className="package-info">
                    <h3>{item.name}</h3>
                    <span className="expiry-text">{item.expiry}</span>
                  </div>

                  <strong>{item.price}</strong>
                </div>
              ))}
            </div>

            <div className="package-notes">
              <h4>Important Notes</h4>
              {pkg.notes.map((note, i) => (
                <p key={i}>✦ {note}</p>
              ))}
            </div>

            {/* UPDATED BUTTON: Sends package data to Checkout */}
            <button 
              className="package-btn"
              onClick={() => navigate('/checkout', {
                state: {
                  isPackage: true,
                  packageTitle: pkg.type,
                  packageOptions: pkg.items // Passes the 3 items to checkout!
                }
              })}
            >
              Choose Package
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}