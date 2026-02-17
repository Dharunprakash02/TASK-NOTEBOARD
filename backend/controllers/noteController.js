import Note from '../models/Note.js';

// @desc    Get all notes
// @route   GET /api/notes
// @access  Public
export const getNotes = async (req, res) => {
    try {
        const notes = await Note.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: notes.length, data: notes });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get single note
// @route   GET /api/notes/:id
// @access  Public
export const getNote = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);

        if (!note) {
            return res.status(404).json({ success: false, message: 'Note not found' });
        }

        res.status(200).json({ success: true, data: note });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Create new note
// @route   POST /api/notes
// @access  Public
export const createNote = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: 'Please provide both title and description'
            });
        }

        const note = await Note.create({ title, description });
        res.status(201).json({ success: true, data: note });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update note
// @route   PUT /api/notes/:id
// @access  Public
export const updateNote = async (req, res) => {
    try {
        const { title, description } = req.body;

        const note = await Note.findById(req.params.id);

        if (!note) {
            return res.status(404).json({ success: false, message: 'Note not found' });
        }

        note.title = title || note.title;
        note.description = description || note.description;

        const updatedNote = await note.save();
        res.status(200).json({ success: true, data: updatedNote });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete note
// @route   DELETE /api/notes/:id
// @access  Public
export const deleteNote = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);

        if (!note) {
            return res.status(404).json({ success: false, message: 'Note not found' });
        }

        await note.deleteOne();
        res.status(200).json({ success: true, data: {}, message: 'Note deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
