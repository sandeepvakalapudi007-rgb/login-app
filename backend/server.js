const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

app.post('/login', (req, res) => {
  const username = req.body.username
  const password = req.body.password

  if(username === 'admin' && password === 'admin') {
    res.status(200).send("Login successful")
  } else {
    res.status(401).send("Invalid credentials")
  }
})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})