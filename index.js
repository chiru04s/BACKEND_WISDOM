const express=require('express')
const app=express()

require('dotenv').config()

const personroutes=require('./routes/person.route.js')
const port=process.env.port||4000
const databaseCon=require('./config/db.js')
//to read data post api
app.use(express.json())
app.use('/api/v2',personroutes)
databaseCon()






app.listen(port,()=>{
    console.log(`server running  on ${port}`)
})