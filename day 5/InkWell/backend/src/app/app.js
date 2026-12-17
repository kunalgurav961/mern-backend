import express from 'express';
import notesModel from '../models/notes.model.js';
const app = express()

// middleware
app.use(express.json())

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
            success: true,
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

export default app;