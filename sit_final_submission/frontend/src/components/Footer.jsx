import React from 'react';

export default function Footer() {
  return (
    <footer className="footer text-center small">
      <div className="container">© {new Date().getFullYear()} Seaside Grand • All rights reserved</div>
    </footer>
  );
}