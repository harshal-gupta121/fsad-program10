import React from 'react';

function Home() {
  return (
    <div className="page">
      <h1>Home Page</h1>
      <p className="lead">
        Welcome to our Single Page Application built with React and React Router.
      </p>
      <p>
        Dynamic rendering without browser reload
      </p>

      <div className="card-grid">
        <div className="info-card blue">
          <h3>Client-Side Routing</h3>
          
        </div>
        <div className="info-card green">
          <h3>Reusable Components</h3>
         
        </div>
        <div className="info-card indigo">
          <h3>Fast Navigation</h3>
          
        </div>
      </div>
    </div>
  );
}

export default Home;
