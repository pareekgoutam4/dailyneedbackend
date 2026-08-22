const mongoose = require("mongoose")


const userSchema  = new mongoose.Schema({

  fullname: {

        type : String,
        required : true,
    },
    email: {

        type : String,
        required : true,
    },
    mobilenumber: {

        type : String,
        required : true,
    },
    password: {

        type : String,
        required : true,
    },
   
    house: {

        type : String,
        required : false,
    },
    near: {

        type : String,
        required : false,
    },
    state: {

        type : String,
        required : false,
    },
    pin: {

        type : String,
        required : false,
    }

})

const user = mongoose.model("user", userSchema)

module.exports = user;