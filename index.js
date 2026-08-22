const express = require("express");
const cors = require("cors");
const connection = require("./connection");
const signupdata = require("./Routes/signupdata");
const productdata = require("./Routes/productdata")
const orderdata = require("./Routes/orderdata");

const app = express();


connection();


app.use(cors({ origin: "*" }));
app.use(express.json()); 

const port = 5000;


app.use("/customer", signupdata);
app.use("/api/products", productdata);
app.use("/api/orders", orderdata);

app.get("/", (req, res) => {
    res.send("Server Started 5000");
});

app.listen(port, () => {
    console.log(`Server IS Running ON ${port}`);
});