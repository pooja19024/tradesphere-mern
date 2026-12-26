import React from "react";

function Team() {
  return (
    <div className="container">

      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center">Meet the Developer</h1>
      </div>

      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >

        <div className="col-md-6 p-3 text-center">
          <div
            className="d-flex align-items-center justify-content-center mx-auto"
            style={{
              width: "180px",
              height: "180px",
              borderRadius: "50%",
              backgroundColor: "#fff0e5",
              color: "#f97316",
              fontSize: "60px",
              fontWeight: "600",
            }}
          >
            PK
          </div>

          <h4 className="mt-4">Pooja Kumari</h4>
          <h6>MERN Stack Developer</h6>
        </div>

        <div className="col-md-6 p-3">
          <p>
            I am an MCA graduate with a strong interest in
            full-stack web development and building
            user-friendly web applications.
          </p>

          <p>
            I developed TradeSphere as a portfolio project
            inspired by Zerodha to strengthen my practical
            knowledge of frontend and backend development.
          </p>

          <p>
            The project is built using React.js, Node.js,
            Express.js, and MongoDB, with features such as
            user authentication, protected routes, a trading
            dashboard, and simulated order placement.
          </p>

          <p>
            Through this project, I aim to demonstrate my
            technical skills, problem-solving abilities,
            and passion for continuous learning.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Team;