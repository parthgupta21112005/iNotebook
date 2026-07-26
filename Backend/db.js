const mongoose = require('mongoose');

const mongoURI = process.env.MONGODB_URI;

const connectToMongo = async () => {
  mongoose.connect(mongoURI).then(()=>console.log("Connected")).catch((e)=>console.log(e.message))
};

module.exports = connectToMongo;