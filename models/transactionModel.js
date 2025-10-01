const mongoose = require("mongoose");

//schema design
const transactionSchema = new mongoose.Schema(
  {
    amount: {
      type: String,
      required: [true, "amount is required"],
    },
    category: {
      type: String,
      required: [true, "category is required"],
    },
    description: {
      type: String,
      required: [true, "desc is required"],
    },
    date: {
        type: String,
        required: [true, "date is required"],
      },
  },
  { timestamps: true }
);

//export
const transactionModel = mongoose.model("transactions", transactionSchema);
module.exports = transactionModel;