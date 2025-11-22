require('dotenv').config()
const express = require('express')
const Runserver = require("./Database/Connection");55
const cors = require('cors');
const router = require('./Routes/UserRoutes');

const app = express()
const PORT = process.env.PORT;

app.use(express.json())
app.use(cors())


//Routes
app.use('/api',router);

Runserver()

app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`)
})