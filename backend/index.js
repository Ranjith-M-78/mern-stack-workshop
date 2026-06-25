const express = require('express') //import express
const app = express()  //create an express app
const port = 3000 //set the port

const details=[
    {
        "name":"ranjith",
        "age":20,
        "dept":"ECE"
    }
]
// get request- one kind of api

app.get('/details',(req,res)=>{
    res.json(details)
})
app.get('/home',(req,res)=>{
    res.send("hello world")
})



//listen to port
app.listen(port, ()=>{
    console.log(`Server is running: ${port}`)
})
