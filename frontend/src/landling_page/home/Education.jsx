import React from "react";

function Education() {
  return (
    <div className="container mt-5">
      <div className="row">

        <div className="col-md-6">
          <img
            src="media/education.svg"
            alt="Stock market education illustration"
            style={{ width: "70%" }}
          />
        </div>

        <div className="col-md-6">
          <h1 className="mb-3 fs-2">
            Free and open market education
          </h1>

          <p>
            Learn about stock market fundamentals, investing,
            and trading through Varsity, a free educational
            resource by Zerodha.
          </p>

          <a
            href="https://zerodha.com/varsity/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none" }}
          >
            Varsity{" "}
            <i
              className="fa fa-long-arrow-right"
              aria-hidden="true"
            ></i>
          </a>

          <p className="mt-5">
            Explore TradingQ&A, an online community for
            discussions related to trading, investing,
            and financial markets.
          </p>

          <a
            href="https://tradingqna.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none" }}
          >
            TradingQ&A{" "}
            <i
              className="fa fa-long-arrow-right"
              aria-hidden="true"
            ></i>
          </a>

        </div>
      </div>
    </div>
  );
}

export default Education;