import React from 'react';

function About() {
  return (
    <div className="page">
      <h1>About Us</h1>
      <p className="lead">
        Learn more about this application and the technologies behind it.
      </p>
      <p>
        This project was created as part of the Full Stack Application Development
        (MCA261IA) lab to demonstrate how Single Page Applications manage multiple
        views using React Router DOM.
      </p>
      <p>
        Instead of duplicating navigation bars across separate HTML files, a single
        layout wraps the routed content so only the active page section updates
        when you navigate.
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