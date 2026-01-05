const mongoose = require('mongoose');

const StudentSchema = mongoose.Schema({
    Stuid      : String,
  Stuname  : String,
  StuPass  : String,
  StuEmail : String,
},{timestamps:true})

module.exports=mongoose.model('Student',StudentSchema)