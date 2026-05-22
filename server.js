// const express = required('express');
// const path = required('path');
// const cors = require("cors");


// // middleware 
// app.use(express.Json());
// app.use(cors());


// app.post("/contct",(req,res)=>{
//     console.log(req.body);
//     res.send("data reseved");
// });

// app.post("/contact",async(req,res)=>{
//  const {name,email,message}=req.body;
//  await Contact.Create({name,email,message});
//  res.Json({"success:true, message: saved successfully"});
// });



const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express(); // ❗ missing tha
const PORT = 9000;

// middleware
app.use(express.json()); // ❗ Json nahi, json hota hai
app.use(cors());

// test route
app.post("/contact", (req, res) => {
  console.log(req.body);
  res.send("data received");
});

// database route (Contact model must exist)
app.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    await Contact.create({ name, email, message }); // ❗ Create -> create

    res.json({
      success: true,
      message: "Saved successfully"
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
