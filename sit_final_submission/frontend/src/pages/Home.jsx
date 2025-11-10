import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="text-center">
      <h1>Seaside Grand</h1>
      <p className="lead">Comfortable stays, seaside views, instant booking.</p>
      <div className="d-flex justify-content-center gap-2">
        <Link to="/rooms" className="btn btn-primary">Browse Rooms</Link>
        <Link to="/contact" className="btn btn-outline-secondary">Contact Us</Link>
      </div>
    </div>
  );
}