const mongoose = require('mongoose');

async function connectDB() {
   try {
       await mongoose.connect('mongodb://localhost:27017/Hotel');
       console.log('Successfully connected to MongoDB');
   } catch (err) {
       console.error('Failed to connect to MongoDB:', err);
   }
}


connectDB();
const ns=new mongoose.Schema({
    name:String,
    age:Number,
    phno:Number
});
const nm=new mongoose.model("records",ns);
const data=new nm({name:'mani',age:19});
data.save();