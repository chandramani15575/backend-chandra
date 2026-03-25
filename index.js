require('dotenv').config()
console.log("chandra mani");  
const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/twitter', (req,res)=>{
    res.send('Hello I am chandra mani')
})
app.get('/login',(req,res)=>{
  res.send('please follow me  in instagram ')
})
app.get('/youtube',(req,res) =>{
  res.send("<h1>suscribe my chanel<h1>")
})

app.listen(process.env.port, () => {
  console.log(`Example app listening on port ${port}`)
})
