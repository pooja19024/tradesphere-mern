import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import GeneralContext from "./GeneralContext";

const Orders = () => {

  const { orderRefresh } = useContext(GeneralContext);

  // State management
  const [allOrders, setAllOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch user-specific orders
  useEffect(() => {

    const controller = new AbortController();

    const fetchOrders = async () => {

      setError("");

      try {

        const response = await axios.get(
          "/allOrders",
          {
            withCredentials: true,
            signal: controller.signal,
          }
        );

        if (!controller.signal.aborted) {
          setAllOrders(response.data);
        }

      } catch (err) {

        if (controller.signal.aborted) return;

        setError(
          err.response?.data?.message ||
          "Unable to fetch orders"
        );

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    };

    fetchOrders();

    return () => controller.abort();

  }, [orderRefresh]);

  // Loading state
  if (loading) {
    return <p>Loading orders...</p>;
  }

  // Error state
  if (error) {
    return <p className="loss">{error}</p>;
  }

  return (
    <div className="orders">

      <h3 className="title">
        Orders ({allOrders.length})
      </h3>

      {allOrders.length === 0 ? (

        <div className="no-orders">

          <p>You haven't placed any orders yet</p>

          <Link to="/" className="btn">
            Get started
          </Link>

        </div>

      ) : (

        <div className="order-table">

          <table>

            <thead>
              <tr>
                <th>Instrument</th>
                <th>Type</th>
                <th>Qty.</th>
                <th>Price</th>
                <th>Total value</th>
              </tr>
            </thead>

            <tbody>

              {allOrders.map((order) => (

                <tr key={order._id}>

                  <td>{order.name}</td>

                  <td
                    className={
                      order.mode === "BUY"
                        ? "profit"
                        : "loss"
                    }
                  >
                    {order.mode}
                  </td>

                  <td>{order.qty}</td>

                  <td>₹{order.price.toFixed(2)}</td>

                  <td>
                    ₹{(order.qty * order.price).toFixed(2)}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
};

export default Orders;