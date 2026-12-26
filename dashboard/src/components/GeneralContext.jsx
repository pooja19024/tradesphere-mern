import React, { useState } from "react";
import BuyActionWindow from "./BuyActionWindow";

// Create global context
const GeneralContext = React.createContext({
  openBuyWindow: (uid) => {},
  closeBuyWindow: () => {},
  orderRefresh: 0,
  refreshOrders: () => {},
});

export const GeneralContextProvider = (props) => {

  // Buy window state
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);

  // Selected stock
  const [selectedStockUID, setSelectedStockUID] = useState("");

  // Order refresh state
  const [orderRefresh, setOrderRefresh] = useState(0);

  // Refresh orders
  const refreshOrders = () => {
    setOrderRefresh((prev) => prev + 1);
  };

  // Open Buy window
  const handleOpenBuyWindow = (uid) => {
    setIsBuyWindowOpen(true);
    setSelectedStockUID(uid);
  };

  // Close Buy window
  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
        orderRefresh,
        refreshOrders,
      }}
    >
      {props.children}

      {isBuyWindowOpen && (
        <BuyActionWindow uid={selectedStockUID} />
      )}

    </GeneralContext.Provider>
  );
};

export default GeneralContext;