const express = require("express");
const Order = require("../module/order");
const router = express.Router();


router.post("/addorder", async (req, res) => {
    try {
        const data = new Order(req.body);
        const saveOrder = await data.save();
        res.status(200).json({ success: true, data: saveOrder });
    } catch (error) {
        res.status(400).json({ message: "Something went wrong", error: error.message });
    }
});


router.get("/getorders", async (req, res) => {
    try {
        const orderData = await Order.find();
        res.status(200).json(orderData);
    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
});


router.put("/updateorder/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const updateOrder = await Order.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json({ success: true, data: updateOrder });
    } catch (error) {
        res.status(400).json({ message: "Something went wrong", error: error.message });
    }
});


router.delete("/deleteorder/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const deleteOrder = await Order.findByIdAndDelete(id);
        res.status(200).json({ success: true, data: deleteOrder });
    } catch (error) {
        res.status(400).json({ message: "Something went wrong", error: error.message });
    }
});

module.exports = router;
