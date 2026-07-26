require('dotenv').config();
const connectToMongo = require('./db');
var cors = require('cors')

connectToMongo();
const express = require('express')
const app = express()
const port = 5000

// Adds headers: Access-Control-Allow-Origin: *
app.use(cors())
app.use(express.json())

app.use('/api/auth',require('./routes/auth')); //auth file ko /api/auth se thunderclient pe check kar sakte hai
app.use('/api/notes',require('./routes/notes'));//notes file ko /api/notes se thunderclient pe check kar sakte hai

app.listen(port, () => {
  console.log(`iNotebook backend listening at  http://localhost:${port}`)//npm start likhke console pe print/listen ho jayega
})

