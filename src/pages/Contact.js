import React from 'react';

function Contact() {
  return (
    <div className="page">
      <h1>Contact Page</h1>
      <p className="lead">
        Have questions or feedback? Reach out using the details below.
      </p>
      <p>
        Our team is happy to help with inquiries about this project, coursework
        examples, or front-end development with React.
      </p>

      <div className="card-grid">
        <div className="info-card indigo">
          <h3>Email</h3>
          <p>support@example.com</p>
        </div>
        <div className="info-card blue">
          <h3>Phone</h3>
          <p>+91 98765 43210</p>
        </div>
        <div className="info-card green">
          <h3>Location</h3>
          <p>Bengaluru, Karnataka, India</p>
        </div>
      </div>

      <div className="section-box">
        <h3>Office Hours</h3>
        <p>Monday – Friday: 9:00 AM to 5:30 PM</p>
        <p>Saturday – Sunday: Closed</p>
      </div>
    </div>
  );
}

export default Contact;