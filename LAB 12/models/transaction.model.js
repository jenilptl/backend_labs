const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    Stuid: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student"
    },
    bookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book"
    },

    quantity: {
      type: Number,
      min: 1
    },

    issueDate: {
      type: Date,
      default: Date.now
    },

    returnDate: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: ["ISSUED", "RETURNED"],
      default: "ISSUED",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Transaction", transactionSchema);