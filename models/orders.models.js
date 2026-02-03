const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Products",
    },
    totalPrice: {
      type: Number,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      default: 1,
    },
    shippingAddress: {
      type: {
        addressId: Number,
        houseNo: String,
        buildingName: String,
        floor: String,
        street: String,
        area: String,
        city: String,
        district: String,
        state: String,
        country: String,
        postalCode: String,
        addressType: String,
        isPrimary: Boolean,
      },
      required: true,
    },
    paymentDetails: {
      paymentMethod: {
        type: String,
        enum: ["Card", "PayPal", "COD"],
        default: "Card",
      },
      status: {
        type: String,
        enum: ["Pending", "Completed", "Failed"],
        default: "Pending",
      },
    },
    orderStatus: {
      type: String,
      enum: ["Processing", "Shipped", "Delivered", "Cancelled"],
      default: "Processing",
    },
    premiumMember: {
      type: Boolean,
      default: false,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Orders = mongoose.model("Orders", orderSchema);

module.exports = Orders;
