import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please add a title'],
            trim: true,
            maxlength: [100, 'Title cannot be more than 100 characters']
        },
        description: {
            type: String,
            required: [true, 'Please add a description'],
            trim: true
        }
    },
    {
        timestamps: true
    }
);

const Note = mongoose.model('Note', noteSchema);

export default Note;
