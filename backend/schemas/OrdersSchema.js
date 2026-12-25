const { Schema } = require("mongoose");

// Define structure for Orders
const OrdersSchema = new Schema({

  userId: {
    type: Schema.Types.ObjectId,
    required: true,
    index: true,
  },

  name: String,
  qty: Number,
  price: Number,
  mode: String,

});

module.exports = { OrdersSchema };