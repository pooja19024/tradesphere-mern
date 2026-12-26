import React, { useState, useEffect } from "react";
import axios from "axios";

const Positions = () => {

  // State management
  const [allPositions, setAllPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch user-specific positions
  useEffect(() => {

    const fetchPositions = async () => {
      try {

        const response = await axios.get(
          "/allPositions",
          { withCredentials: true }
        );

        setAllPositions(response.data);

      } catch (err) {

        setError(
          err.response?.data?.message ||
          "Unable to fetch positions"
        );

      } finally {
        setLoading(false);
      }
    };

    fetchPositions();

  }, []);

  // Format amount
  const formatAmount = (amount) =>
    amount.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  // Loading state
  if (loading) {
    return <p>Loading positions...</p>;
  }

  // Error state
  if (error) {
    return <p className="loss">{error}</p>;
  }

  return (
    <>

      <h3 className="title">
        Positions ({allPositions.length})
      </h3>

      <div className="order-table">

        <table>

          <thead>
            <tr>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg.</th>
              <th>LTP</th>
              <th>P&L</th>
              <th>Chg.</th>
            </tr>
          </thead>

          <tbody>

            {/* Empty positions */}
            {allPositions.length === 0 && (
              <tr>
                <td colSpan={7}>
                  No positions available
                </td>
              </tr>
            )}

            {/* Display positions */}
            {allPositions.map((stock) => {

              const curValue = stock.price * stock.qty;

              const profitLoss =
                curValue - stock.avg * stock.qty;

              const profClass =
                profitLoss >= 0 ? "profit" : "loss";

              const dayClass =
                parseFloat(stock.day) < 0
                  ? "loss"
                  : "profit";

              return (

                <tr key={stock._id}>

                  <td>{stock.product}</td>

                  <td>{stock.name}</td>

                  <td>{stock.qty}</td>

                  <td>{formatAmount(stock.avg)}</td>

                  <td>{formatAmount(stock.price)}</td>

                  <td className={profClass}>
                    {formatAmount(profitLoss)}
                  </td>

                  <td className={dayClass}>
                    {stock.day}
                  </td>

                </tr>

              );
            })}

          </tbody>

        </table>

      </div>

    </>
  );
};

export default Positions;