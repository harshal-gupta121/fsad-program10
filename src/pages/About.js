import React from 'react';

function About() {
  return (
    <div className="page">
      <h1>About Us</h1>
      <p className="lead">
        Learn more about this application and the technologies behind it.
      </p>

      <div className="section-box">
        <h3>Technologies Used</h3>
        <ul className="styled-list">
          <li><strong>React.js:</strong> Builds modular, component-based user interfaces.</li>
          <li><strong>React Router DOM:</strong> Handles URL-based navigation on the client side.</li>
          <li><strong>CSS3:</strong> Styles the navigation bar, layout cards, and responsive grid.</li>
        </ul>
      </div>
    </div>
  );
}

export default About;
