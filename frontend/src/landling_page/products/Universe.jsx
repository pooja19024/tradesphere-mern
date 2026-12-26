import React from "react";
import { useNavigate } from "react-router-dom";

function Universe() {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <div className="row text-center">

        <h1>The TradeSphere Universe</h1>

        <p>
          Explore examples of trading and investment platforms.
        </p>

        <div className="col-4 p-3 mt-5">
          <img
            src="media/smallcaseLogo.png"
            alt="Smallcase"
            style={{ width: "180px" }}
          />
          <p className="text-small text-muted">
            Thematic investment platform
          </p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img
            src="media/streakLogo.png"
            alt="Streak"
            style={{ width: "180px" }}
          />
          <p className="text-small text-muted">
            Algo & strategy platform
          </p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img
            src="media/sensibullLogo.svg"
            alt="Sensibull"
            style={{ width: "180px" }}
          />
          <p className="text-small text-muted">
            Options trading platform
          </p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img
            src="media/zerodhaFundhouse.png"
            alt="Zerodha Fund House"
            style={{ width: "180px" }}
          />
          <p className="text-small text-muted">
            Asset management
          </p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img
            src="media/goldenpiLogo.png"
            alt="GoldenPi"
            style={{ width: "180px" }}
          />
          <p className="text-small text-muted">
            Bonds trading platform
          </p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img
            src="media/dittoLogo.png"
            alt="Ditto"
            style={{ width: "150px" }}
          />
          <p className="text-small text-muted">
            Insurance platform
          </p>
        </div>

        <button
          className="p-2 btn btn-orange fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
          onClick={() => navigate("/signup")}
        >
          Signup Now
        </button>

      </div>
    </div>
  );
}

export default Universe;