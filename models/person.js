const mongoose=require('mongoose')
//schema for db
const personSchema=mongoose.Schema(
    {
        name:String,
        age:Number
    }
)

const Person=mongoose.model('Person',personSchema)


module.exports=Person