const mongoose = require('mongoose');

const BookSchema = mongoose.Schema({
  Bookid          :   String,            
  BookTitle   :   String,
  BookAuthor  :   String,
  BookType    :   String,
  BookPrice   :   Number,
  totalQuantity:  Number,
  availableQuantity: Number
},{timestamps:true})

module.exports=mongoose.model('Book',BookSchema)