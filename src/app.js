// create server instance & config server(middleware, apis, )

const express = require('express');

const authRouter = require("./routes/auth.routes")




const app = express();

app.use("/api/auth", authRouter)

module.exports = app