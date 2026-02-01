const Person=require('../models/person.js')

 async function getPersons(req,res)
{
    try{
        const result= await Person.find()
        res.status(200).json(result)

    }
    catch(err){
        res.status(500).json({message:err})
    }
}

 async function addPersons(req,res)
{   const{name,age}=req.body
    try{
       const result=await Person.create({name,age})
        res.status(200).json({message:'person created sucessfully'})


    }
    catch(err){
        res.status(500).json({message:err})
    }
}

 async function editPerson(req,res)
{   const {id}=req.params
    const{name,age}=req.body
    try{
        const result= await Person.findByIdAndUpdate(id,{name,age})
        res.status(200).json({message:"updated sucessfully"})

    }
    catch(err){
        res.status(500).json({message:err})
    }
}

 async function deletePerson(req,res)
{   const {id}=req.params
    
    try{
        const result= await Person.findByIdAndDelete(id)
        res.status(200).json({message:"deleted sucessfully"})

    }
    catch(err){
        res.status(500).json({message:err})
    }
}

module.exports={getPersons,addPersons,editPerson,deletePerson}