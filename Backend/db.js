const mongoose = require('mongoose');

const mongoURI = "mongodb://localhost:27017/iNotebook"; // apna URI yahan daalo

const connectToMongo = async () => {
  mongoose.connect(mongoURI).then(()=>console.log("Connected")).catch((e)=>console.log(e.message))
};

module.exports = connectToMongo;