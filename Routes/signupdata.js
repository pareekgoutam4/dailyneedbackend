const express = require("express");
const user = require("../module/shemas");
const router = express.Router();


router.post("/signup", async (req, res) => {
    try {
        const data = new user(req.body);
        const savedata = await data.save();
        res.status(200).json({
            message: "Signup successful",
            data: savedata
        });
    } catch (error) {
        res.status(400).json({
            message: "Something went wrong",
            error: error.message
        });
    }
});


router.get("/getusers", async (req, res) => {
    try {
        const userdata = await user.find({});
        res.status(200).json({ data: userdata });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
});


router.put("/update/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const updatedUser = await user.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(400).json({ message: "Something went wrong", error: error.message });
    }
});


router.delete("/delete/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const deleteuser = await user.findByIdAndDelete(id);
        res.status(200).json({ success: true, data: deleteuser });
    } catch (error) {
        res.status(400).json({ message: "Something went wrong", error: error.message });
    }
});

module.exports = router;
