const mongoose = require('mongoose');



function connectToDB() {

    mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Server is connected to DB")
    })
    .catch(err => {
        console.log("Error connecting to DB")
        process.exit(1); //stop the server if DB connection fails
    })
}


module.exports = connectToDB;