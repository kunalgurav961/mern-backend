import mongoose from 'mongoose'


const notesSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            minlength: [5, 'Title must be at least 5 characters'],
            maxlength: [100, 'Title cannot be more than 100 characters']
        },
        note: {
            type: String,
            required: [true, 'Note content is required'],
            trim: true,
            maxlength: [5000, 'Note cannot be more than 5000 characters']
        }
    },
    {
        timestamps: true // adds createdAt and updatedAt automatically
    }
)

// Still saved in the "notes" collection (Mongoose turns "Note" into "notes")
const notesModel = mongoose.model('Note', notesSchema)

export default notesModel;
