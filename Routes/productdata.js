const express = require("express");
const Product = require("../module/product");
const router = express.Router();


router.post("/addproduct", async (req, res) => {
    try {
        const data = new Product(req.body);
        const savedProduct = await data.save();
        res.status(200).json({ success: true, data: savedProduct });
    } catch (error) {
        res.status(400).json({ message: "Something went wrong", error: error.message });
    }
});


router.get("/getproducts", async (req, res) => {
    try {
        const productData = await Product.find();
        res.status(200).json(productData);
    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
});

router.put("/updateproduct/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const updatedProduct = await Product.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json({ success: true, data: updatedProduct });
    } catch (error) {
        res.status(400).json({ message: "Something went wrong", error: error.message });
    }
});


router.delete("/deleteproduct/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const deleteProduct = await Product.findByIdAndDelete(id);
        res.status(200).json({ success: true, data: deleteProduct });
    } catch (error) {
        res.status(400).json({ message: "Something went wrong", error: error.message });
    }
});

module.exports = router;
