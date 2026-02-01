const express=require('express')
const { getPersons, addPersons, editPerson, deletePerson } = require('../controllers/user')

const router=express()

router.get('/',getPersons)
router.post('/add',addPersons)
router.put('/edit/:id',editPerson)
router.delete('/delete/:id',deletePerson)

module.exports=router