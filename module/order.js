const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

    customername: {
        type: String,
        required: true
    },

    customeremail: {
        type: String,
        required: true
    },

    customeraddress: {
        type: String,
        required: true
    },

    products: [
        {
            name: {
                type: String,
                required: true
            },

            quantity: {
                type: Number,
                required: true
            }
        }
    ],

    totalprice: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        default: "Pending"
    }

}, { timestamps: true });

const Order = mongoose.model("order", orderSchema);

module.exports = Order;