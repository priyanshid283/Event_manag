const express = require('express')
const app = express()
const port = 5000
const mongoose = require("mongoose")
const cors = require("cors");
//const mongodb = require("./db")
 const User = require("./models/User")
 
app.use(cors());
app.use(express.json());
mongoose.connect("mongodb+srv://priyanshi:TCS@cluster0.eee7c54.mongodb.net/eventDB")
.then(()=>{
    console.log("monodb connected");
})
.catch((err)=>{
    console.log(err);
})
app.use(express.urlencoded({extended:true}));

app.post("/register", async(req,res)=>{
    try {
        console.log("req body =", req.body)
        const user = new User(req.body)
       const data= await user.save()
           console.log("database me data",data);
        res.json({
            message:"User registered successfully"
        })
    } catch(error){
        res.json({
            message:error.message
        })
    }
})
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // DB me email search
    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.json({
        message: "User not found"
      });
    }

    // password compare
    if (existingUser.password !== password) {
      return res.json({
        message: "Incorrect password"
      });
    }

    res.json({
      message: "Login successful"
    });

  } catch (error) {
    console.log(error);
    res.json({
      message: error.message
    });
  }
});
const Event = require("./models/Event");

app.get("/events", async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (error) {
    res.json({
      message: error.message
    });
  }
});
app.post("/create-event", async (req, res) => {
  try {
    const event = new Event(req.body);

    await event.save();

    res.json({
      message: "Event Created Successfully"
    });
  } catch (error) {
    console.log(error);
    res.json({
      message: error.message
    });
  }
});
app.get('/', (req, res) => {
  res.send('Hello World!')
})



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

