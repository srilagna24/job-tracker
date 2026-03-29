const express = require("express");
const router = express.Router();
const Application = require("../models/Application");

router.get("/", async (req,res)=>{
 const apps = await Application.find();
 res.json(apps);
});

router.post("/", async (req,res)=>{
 const newApp = new Application(req.body);
 await newApp.save();
 res.json(newApp);
});

router.delete("/:id", async (req,res)=>{
 await Application.findByIdAndDelete(req.params.id);
 res.json({message:"Deleted"});
});

module.exports = router;