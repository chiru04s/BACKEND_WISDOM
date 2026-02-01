const mongoose=require('mongoose')


function databaseCon()
{
    mongoose.connect('mongodb://localhost:27017/apple')
.then(()=>{
console.log('connection sucessful')
})
.catch((err)=>{console.log(err)})
}

module.exports= databaseCon