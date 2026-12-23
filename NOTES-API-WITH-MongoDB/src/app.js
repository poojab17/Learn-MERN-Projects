const express = require('express');
const app = express();

const myrouter = express.Router();
let notes = [
    {
        title : "My first note",
        note : "I made my first note"
    }
]


myrouter.get('/getNotes', (req, res) =>{
    res.send(notes);
    console.log("Got the notes");
});


myrouter.post('/addNotes', (req, res) => {

    notes.push(req.body);
    console.log(req.body);

    res.status(201).json({
        message: "Note added successfully",
        notes: notes
    });
});

module.exports = myrouter;