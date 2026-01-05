const mongoose = require('mongoose');

const LibrarianSchema = mongoose.Schema({
    id          : String,
  librarianName : String,
  librarianEmail: String,
  librarianPhone: Number
},{timestamps:true})

module.exports=mongoose.model('Librarian',LibrarianSchema)