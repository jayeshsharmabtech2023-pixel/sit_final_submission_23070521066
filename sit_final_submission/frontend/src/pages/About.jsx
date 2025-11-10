import React from 'react';

export default function About() {
  return (
    <div>
      <h2>About Seaside Grand</h2>
      <p>We offer luxury seafront accommodation with modern amenities: pool, spa, gym and complimentary breakfast.</p>
      <div className="row">
        <div className="col-md-6">
          <div className="card p-3 shadow-sm">
            <h5>Amenities</h5>
            <ul>
              <li>Outdoor pool & spa</li>
              <li>Gym & wellness centre</li>
              <li>24/7 front desk & concierge</li>
            </ul>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card p-3 shadow-sm">
            <h5>Sustainability</h5>
            <p>Energy-saving practices and locally sourced food.</p>
          </div>
        </div>
      </div>
    </div>
  );
}