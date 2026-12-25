import React, { useState, useEffect } from "react";
import axios from "axios";
import { VerticalGraph } from "./VerticalGraph";

const Holdings = () => {

  const [allHoldings, setAllHoldings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch user-specific holdings
  useEffect(() => {

    const fetchHoldings = async () => {
      try {

        const response = await axios.get(
          "/allHoldings",
          { withCredentials: true }
        );

        setAllHoldings(response.data);

      } catch (err) {

        setError(
          err.response?.data?.message ||
          "Unable to fetch holdings"
        );

      } finally {
        setLoading(false);
      }
    };

    fetchHoldings();

  }, []);

  // Calculate total investment
  const totalInvestment = allHoldings.reduce(
    (total, stock) => total + stock.avg * stock.qty,
    0
  );

  // Calculate current value
  const currentValue = allHoldings.reduce(
    (total, stock) => total + stock.price * stock.qty,
    0
  );

  // Calculate profit and loss
  const profitLoss = currentValue - totalInvestment;

  const profitPercentage =
    totalInvestment > 0
      ? (profitLoss / totalInvestment) * 100
      : 0;

  // Format amount
  const formatAmount = (amount) =>
    amount.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  // Prepare chart data
  const data = {
    labels: allHoldings.map((stock) => stock.name),

    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  // Loading state
  if (loading) {
    return <p>Loading holdings...</p>;
  }

  // Error state
  if (error) {
    return <p className="loss">{error}</p>;
  }

  return (
    <>
      <h3 className="title">
        Holdings ({allHoldings.length})
      </h3>

      <div className="order-table">

        <table>

          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>

          <tbody>

            {allHoldings.length === 0 && (
              <tr>
                <td colSpan={8}>
                  No holdings available
                </td>
              </tr>
            )}

            {allHoldings.map((stock) => {

              const curValue = stock.price * stock.qty;

              const stockProfit =
                curValue - stock.avg * stock.qty;

              const profClass =
                stockProfit >= 0 ? "profit" : "loss";

              const dayClass =
                parseFloat(stock.day) < 0
                  ? "loss"
                  : "profit";

              return (
                <tr key={stock._id}>

                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{formatAmount(stock.avg)}</td>
                  <td>{formatAmount(stock.price)}</td>
                  <td>{formatAmount(curValue)}</td>

                  <td className={profClass}>
                    {formatAmount(stockProfit)}
                  </td>

                  <td className={profClass}>
                    {stock.net}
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

      {/* Dynamic portfolio summary */}

      <div className="row">

        <div className="col">
          <h5>{formatAmount(totalInvestment)}</h5>
          <p>Total investment</p>
        </div>

        <div className="col">
          <h5>{formatAmount(currentValue)}</h5>
          <p>Current value</p>
        </div>

        <div className="col">
          <h5 className={profitLoss >= 0 ? "profit" : "loss"}>
            {formatAmount(profitLoss)} (
            {profitPercentage >= 0 ? "+" : ""}
            {profitPercentage.toFixed(2)}%)
          </h5>
          <p>P&L</p>
        </div>

      </div>

      {/* Chart visualization */}

      {allHoldings.length > 0 && (
        <VerticalGraph data={data} />
      )}

    </>
  );
};

export default Holdings;