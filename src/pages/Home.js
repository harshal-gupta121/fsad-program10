import React from 'react';

function Home() {
  return (
    <div className="page">
      <h1>Home Page</h1>
      <p className="lead">
        Welcome to our Single Page Application built with React and React Router.
      </p>
      <p>
        In a traditional website, clicking a link asks the server for a brand-new
        HTML page and triggers a full browser reload. Here, all navigation happens
        directly in the browser so switching between views feels instant and smooth.
      </p>

      <div className="card-grid">
        <div className="info-card blue">
          <h3>Client-Side Routing</h3>
          <p>
            URLs stay synchronized with the UI using BrowserRouter, Routes, and
            Route without reloading the page.
          </p>
        </div>
        <div className="info-card green">
          <h3>Reusable Components</h3>
          <p>
            Each page lives in its own modular file inside src/pages, keeping the
            project clean and easy to maintain.
          </p>
        </div>
        <div className="info-card indigo">
          <h3>Fast Navigation</h3>
          <p>
            Use the Home, About, and Contact links in the navigation bar above to
            explore each view immediately.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;