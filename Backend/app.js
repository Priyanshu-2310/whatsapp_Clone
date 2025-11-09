const express = require('express')
const app = express()
const db = require('./config/mongodb')


app.get('/', function(req, res){
    res.send('hello')
})


app.listen(3000)