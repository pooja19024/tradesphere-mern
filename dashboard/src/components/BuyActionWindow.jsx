import React, { useState, useContext } from "react";
import axios from "axios";

import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid }) => {

  const generalContext = useContext(GeneralContext);

  // State management
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Calculate estimated order value
  const orderValue =
    Number(stockQuantity) * Number(stockPrice);

  // Handle Buy button
  const handleBuyClick = async () => {

    if (loading) return;

    setError("");

    const qty = Number(stockQuantity);
    const price = Number(stockPrice);

    // Validate order details
    if (
      !Number.isSafeInteger(qty) ||
      qty <= 0 ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      setError("Please enter valid quantity and price");
      return;
    }

    setLoading(true);

    try {

      // Send authenticated order request
      await axios.post(
        "/newOrder",
        {
          name: uid,
          qty,
          price,
          mode: "BUY",
        },
        {
          withCredentials: true,
        }
      );

      // Notify Orders page about the new order
      generalContext.refreshOrders();

      // Close window after successful order
      generalContext.closeBuyWindow();

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Unable to place order"
      );

    } finally {
      setLoading(false);
    }
  };

  // Handle Cancel button
  const handleCancelClick = () => {
    generalContext.closeBuyWindow();
  };

  return (

    <div
      className="container"
      id="buy-window"
      draggable="true"
    >

      <div className="regular-order">

        <div className="inputs">

          {/* Quantity Input */}
          <fieldset>
            <legend>Qty.</legend>

            <input
              type="number"
              name="qty"
              id="qty"
              min="1"
              step="1"
              value={stockQuantity}
              disabled={loading}
              onChange={(e) =>
                setStockQuantity(e.target.value)
              }
            />

          </fieldset>

          {/* Price Input */}
          <fieldset>
            <legend>Price</legend>

            <input
              type="number"
              name="price"
              id="price"
              min="0.05"
              step="0.05"
              value={stockPrice}
              disabled={loading}
              onChange={(e) =>
                setStockPrice(e.target.value)
              }
            />

          </fieldset>

        </div>

      </div>

      {/* Error message */}
      {error && (
        <p className="loss">{error}</p>
      )}

      {/* Action Buttons */}
      <div className="buttons">

        <span>
          Order value ₹
          {orderValue.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </span>

        <div>

          <button
            type="button"
            className="btn btn-blue"
            onClick={handleBuyClick}
            disabled={loading}
          >
            {loading ? "Placing order..." : "Buy"}
          </button>

          <button
            type="button"
            className="btn btn-grey"
            onClick={handleCancelClick}
            disabled={loading}
          >
            Cancel
          </button>

        </div>

      </div>

    </div>
  );
};

export default BuyActionWindow;