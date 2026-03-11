const express = require('express');
const DBconnect = require('./config/db');
const Authrouter = require('./features/auth/auth.route');
const errorMiddleware = require('./middleware/error.middleware');
const cors = require('cors');

const app = express()

DBconnect()
app.use(express.json())
app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true
}))


app.use("/api/auth",Authrouter)

app.use(errorMiddleware)
module.exports = app