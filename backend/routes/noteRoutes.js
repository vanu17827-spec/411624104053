const express = require("express");
const router = express.Router();
const Note = require("../models/Note");

// Create
router.post("/", async(req,res)=>{
    const note = new Note({
        message:req.body.message
    });

    await note.save();
    res.json(note);
});

// Read
router.get("/", async(req,res)=>{
    const notes = await Note.find();
    res.json(notes);
});

// Update
router.put("/:id", async(req,res)=>{
    const note = await Note.findByIdAndUpdate(
        req.params.id,
        {message:req.body.message},
        {new:true}
    );

    res.json(note);
});

// Delete
router.delete("/:id", async(req,res)=>{
    await Note.findByIdAndDelete(req.params.id);
    res.json({message:"Deleted"});
});

module.exports = router;