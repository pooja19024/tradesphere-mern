const { Schema } = require("mongoose");

// Define structure of Holdings document
const HoldingsSchema = new Schema({

  userId: {
    type: Schema.Types.ObjectId,
    required: true,
    index: true,
  },

  name: String,
  qty: Number,
  avg: Number,
  price: Number,
  net: String,
  day: String,

});

module.exports = { HoldingsSchema };