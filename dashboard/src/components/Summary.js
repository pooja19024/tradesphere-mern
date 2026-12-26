
import React, { useState, useEffect } from "react";
import axios from "axios";

const Summary = () => {
  const [username, setUsername] = useState("");
  const [holdingsCount, setHoldingsCount] = useState(0);
  const [ordersCount, setOrdersCount] = useState(0);
  const [positionsCount, setPositionsCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch authenticated user and dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setError("");

        const [profile, holdings, orders, positions] =
          await Promise.all([
            axios.get("/api/auth/profile", {
              withCredentials: true,
            }),

            axios.get("/allHoldings", {
              withCredentials: true,
            }),

            axios.get("/allOrders", {
              withCredentials: true,
            }),

            axios.get("/allPositions", {
              withCredentials: true,
            }),
          ]);

        setUsername(profile.data.user?.username || "");
        setHoldingsCount(holdings.data.length);
        setOrdersCount(orders.data.length);
        setPositionsCount(positions.data.length);

      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
        setError("Unable to load dashboard data. Please refresh.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <>
      {/* Welcome Section */}
      <div className="username">
        <h6>
          Hi, {username
            ? username.charAt(0).toUpperCase() + username.slice(1)
            : "User"}!
        </h6>

        <p style={{ color: "#777", fontSize: "14px" }}>
          Welcome to your TradeSphere dashboard.
        </p>

        <hr className="divider" />
      </div>

      {/* Demo Equity Section */}
      <div className="section">
        <span>
          <p>Equity (Demo)</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>₹3,740</h3>
            <p>Illustrative margin</p>
          </div>

          <hr />

          <div className="second">
            <p>
              Margins used <span>₹0</span>
            </p>

            <p>
              Opening balance <span>₹3,740</span>
            </p>
          </div>
        </div>

        <p style={{ fontSize: "12px", color: "#888" }}>
          Illustrative values only. Not an actual account balance.
        </p>

        <hr className="divider" />
      </div>

      {/* Account Overview */}
      <div className="section">
        <span>
          <p>Account Overview</p>
        </span>

        {loading ? (
          <p>Loading dashboard data...</p>
        ) : error ? (
          <p className="loss">{error}</p>
        ) : (
          <div className="data">
            <div className="first">
              <h3>{holdingsCount}</h3>
              <p>Total Holdings</p>
            </div>

            <hr />

            <div className="second">
              <p>
                Total Orders <span>{ordersCount}</span>
              </p>

              <p>
                Open Positions <span>{positionsCount}</span>
              </p>
            </div>
          </div>
        )}

        <hr className="divider" />
      </div>

      {/* Educational Disclaimer */}
      <p
        style={{
          fontSize: "12px",
          color: "#888",
          lineHeight: "1.6",
        }}
      >
        TradeSphere is an educational trading simulation
        platform. No real money or live stock trades are involved.
      </p>
    </>
  );
};

export default Summary;
