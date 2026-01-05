const mongoose = require('mongoose');

const BookSchema = mongoose.Schema({
  Bookid          :   String,            
  BookTitle   :   String,
  BookAuthor  :   String,
  BookType    :   String,
  BookPrice   :   Number
},{timestamps:true})

module.exports=mongoose.model('Book',BookSchema)