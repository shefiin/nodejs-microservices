const express = require('express')
const mongoose = require('mongoose')
const bodyParser = require('body-parser')

const app = express()
const port = 3001

app.use(bodyParser.json())

//changed the localhost to mongo since mongo and app is running in the container

// mongoose.connect('mongodb://localhost:27017/users')
//   .then(() => console.log("Connected to MongoDB"))
//   .catch(err => console.log("MongoDB connection error:", err)); 

mongoose.connect('mongodb://mongo:27017/users')
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.log("MongoDB connection error:", err));


const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
});

const User = mongoose.model('User', UserSchema);

app.get('/users', async (req, res) => {
  const users = await User.find();
  res.json(users)
})

app.post('/users', async(req, res) => {
  const { name, email} = req.body;

  try {
    const user = new User({name, email});
    await user.save()
    res.status(201).json(user);
  } catch(error){
      console.log("error saving", error);
      res.status(500).json({error: "some error"});
  }
});

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`User service listening on port ${port}`)
})
