import React from "react";

function Awards() {
  return (
    <div className="container mt-5">
      <div className="row">

        {/* Left Side Image */}
        <div className="col-md-6 p-5">
          <img
            src="media/largestBroker.svg"
            alt="Trading and investment illustration"
            style={{ width: "100%" }}
          />
        </div>

        {/* Right Side Content */}
        <div className="col-md-6 p-5 mt-5">
          <h1>Explore Trading with TradeSphere</h1>

          <p className="mb-5 text-muted">
            TradeSphere is a MERN Stack project designed to
            demonstrate a modern trading platform through
            a simulated and user-friendly experience.
          </p>

          <div className="row">
            <div className="col-6">
              <ul>
                <li>
                  <p>User authentication</p>
                </li>
                <li>
                  <p>Interactive dashboard</p>
                </li>
                <li>
                  <p>Stock watchlist</p>
                </li>
              </ul>
            </div>

            <div className="col-6">
              <ul>
                <li>
                  <p>Simulated order placement</p>
                </li>
                <li>
                  <p>Holdings and positions</p>
                </li>
                <li>
                  <p>Personalized user profile</p>
                </li>
              </ul>
            </div>
          </div>

          <p className="text-muted mt-3">
            Built with React.js, Node.js, Express.js,
            and MongoDB.
          </p>

        </div>
      </div>
    </div>
  );
}

export default Awards;