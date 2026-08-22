const mongoose = require("mongoose");

const connectDB = async () => {
    
    mongoose.connect("mongodb+srv://pareekgoutam4_db_user:fUQieNqkWO1PLJno@cluster0.luxe7gd.mongodb.net/?appName=Cluster0" , {
        family  : 4
    })
        .then(() => {
            console.log("Mongoose Connected Successfully");
        })
        .catch((error) => {
            console.log("Mongoose Not Connected", error);
        });
};

module.exports = connectDB;