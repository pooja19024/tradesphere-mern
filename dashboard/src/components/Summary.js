import React, { useState, useEffect } from "react";
import axios from "axios";

const Summary = () => {

  // State to store username
  const [username, setUsername] = useState("");

  // Fetch authenticated user details
  useEffect(() => {

    const fetchUser = async () => {
      try {
        const res = await axios.get(
          "http://localhost:4000/api/auth/profile",
          { withCredentials: true }
        );

        setUsername(res.data.user.username);

      } catch (error) {
        console.error("Failed to fetch user:", error);
      }
    };

    fetchUser();

  }, []);

  return (
    <>
      <div className="username">
        <h6>
          Hi, {username
            ? username.charAt(0).toUpperCase() + username.slice(1)
            : "User"}!
        </h6>

        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>3.74k</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>0</span>{" "}
            </p>
            <p>
              Opening balance <span>3.74k</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings (13)</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className="profit">
              1.55k <small>+5.20%</small>{" "}
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>31.43k</span>{" "}
            </p>
            <p>
              Investment <span>29.88k</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;