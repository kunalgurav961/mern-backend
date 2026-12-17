import express from 'express';
import mongoose from 'mongoose';
import notesModel from '../models/notes.model.js';
import cors from 'cors';
const app = express()

// middleware
app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173', // no trailing slash: must match the browser's Origin exactly
    credentials: true // needed because the frontend sends withCredentials: true
}))
// create
app.post('/add-note', async (req, res) => {
    // req.body is undefined if the client sent no JSON body
    const { title, note } = req.body ?? {}

    try {
        // only pick the fields we expect, the schema validates them
        const newNote = await notesModel.create({ title, note })

        return res.status(201).json({
            success: true,
            message: 'Note added',
            data: newNote
        })
    } catch (error) {

        // wrong / missing data → 400 with readable messages
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map((err) => err.message)
            return res.status(400).json({
                success: false,
                message: 'Invalid note data',
                errors
            })
        }

        // anything else is a server problem → 500, don't leak details
        console.error('add-note failed:', error)
        return res.status(500).json({
            success: false,
            message: 'Something went wrong, please try again'
        })
    }
})

// read
app.get('/notes', async (req, res) => {
    try {
        const notes = await notesModel.find();
        return res.status(200).json({
            success: true,
            msg: "all notes",
            data: notes
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            msg: "can't read properly"
        })
    }
});

app.put("/update/:id", async (req, res) => {
    const { id } = req.params;
    const { title, note } = req.body;
    try {
        const updatedNote = await notesModel.findByIdAndUpdate(id, {
            $set: {
                title, note
            }
        },
            { new: true, runValidators: true });
        return res.status(200).json({
            success: true,
            message: "note updated",
            updatedNote
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "can't update"
        })
    }
})

// delete
app.delete('/delete/:id', async (req, res) => {
    const { id } = req.params

    // a malformed id would make Mongoose throw a CastError → treat it as a bad request
    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid note id'
        })
    }

    try {
        const deletedNote = await notesModel.findByIdAndDelete(id)

        // valid id, but no note with it
        if (!deletedNote) {
            return res.status(404).json({
                success: false,
                message: 'Note not found'
            })
        }

        return res.status(200).json({
            success: true,
            message: 'Note deleted',
            data: deletedNote
        })
    } catch (error) {
        console.error('delete failed:', error)
        return res.status(500).json({
            success: false,
            message: "can't delete"
        })
    }
})

export default app;