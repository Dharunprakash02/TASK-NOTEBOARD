import { useState, useEffect } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import { getAllNotes, createNote, updateNote, deleteNote, type Note } from './services/api';
import './index.css';

function App() {
    const [notes, setNotes] = useState<Note[]>([]);
    const [editingNote, setEditingNote] = useState<Note | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch all notes on component mount
    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getAllNotes();
            setNotes(data);
        } catch (err) {
            setError('Failed to load notes. Please make sure the backend server is running.');
            console.error('Error fetching notes:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateNote = async (note: Omit<Note, '_id'>) => {
        try {
            const newNote = await createNote(note);
            setNotes([newNote, ...notes]);
        } catch (err) {
            alert('Failed to create note. Please try again.');
            console.error('Error creating note:', err);
        }
    };

    const handleUpdateNote = async (note: Omit<Note, '_id'>) => {
        if (!editingNote?._id) return;

        try {
            const updatedNote = await updateNote(editingNote._id, note);
            setNotes(notes.map((n) => (n._id === updatedNote._id ? updatedNote : n)));
            setEditingNote(null);
        } catch (err) {
            alert('Failed to update note. Please try again.');
            console.error('Error updating note:', err);
        }
    };

    const handleDeleteNote = async (id: string) => {
        try {
            await deleteNote(id);
            setNotes(notes.filter((note) => note._id !== id));
        } catch (err) {
            alert('Failed to delete note. Please try again.');
            console.error('Error deleting note:', err);
        }
    };

    const handleEditNote = (note: Note) => {
        setEditingNote(note);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingNote(null);
    };

    return (
        <div className="min-h-screen py-8 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <header className="text-center mb-12 animate-slide-up">
                    <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        💡 ThinkerBoard
                    </h1>
                    <p className="text-gray-600 text-lg">Organize your thoughts, ideas, and inspiration</p>
                </header>

                {/* Error Message */}
                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-lg animate-slide-up">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-red-700">{error}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Note Form */}
                <NoteForm
                    onSubmit={editingNote ? handleUpdateNote : handleCreateNote}
                    editingNote={editingNote}
                    onCancel={handleCancelEdit}
                />

                {/* Loading State */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                        <p className="text-gray-600 mt-4">Loading notes...</p>
                    </div>
                ) : (
                    /* Notes List */
                    <NoteList
                        notes={notes}
                        onEdit={handleEditNote}
                        onDelete={handleDeleteNote}
                    />
                )}
            </div>
        </div>
    );
}

export default App;
