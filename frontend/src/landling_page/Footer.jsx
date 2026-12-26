import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-5">
        <div className="row mt-5">

          <div className="col">
            <img
              src="/media/TradeSphereLogo.png"
              alt="TradeSphere logo"
              style={{ width: "65%" }}
            />

            <p
              className="text-muted mt-3"
              style={{ fontSize: "15px" }}
            >
              &copy; {new Date().getFullYear()} TradeSphere.
              Built for educational purposes.
            </p>

            <p className="text-muted">
              A MERN Stack portfolio project inspired by Zerodha.
            </p>
          </div>

          <div className="col">
            <h6>Company</h6>
            <Link to="/">Home</Link>
            <br />
            <Link to="/about">About</Link>
            <br />
            <Link to="/products">Products</Link>
            <br />
            <Link to="/pricing">Pricing</Link>
          </div>

          <div className="col">
            <h6>Support</h6>
            <Link to="/support">Support</Link>
          </div>

          <div className="col">
            <h6>Account</h6>
            <Link to="/signup">Open a demo account</Link>
            <br />
            <Link to="/login">Login</Link>
          </div>

        </div>

        <div
          className="mt-5 pb-4 text-muted"
          style={{ fontSize: "14px" }}
        >
          <p>
            <strong>Disclaimer:</strong> TradeSphere is an
            independent educational and portfolio project
            designed to demonstrate full-stack web development
            and simulated trading functionality.
          </p>

          <p>
            TradeSphere is not a registered stockbroker,
            financial institution, or investment advisory
            service. It is not affiliated with Zerodha or
            any stock exchange.
          </p>

          <p>
            All trading activities are simulated for
            demonstration purposes. No real money or
            securities are traded through this platform.
          </p>

          <p className="text-center mt-4">
            Designed and developed by Pooja Kumari.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;