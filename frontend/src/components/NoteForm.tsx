import React, { useState, useEffect } from 'react';
import type { Note } from '../services/api';

interface NoteFormProps {
    onSubmit: (note: Omit<Note, '_id'>) => Promise<void>;
    editingNote?: Note | null;
    onCancel?: () => void;
}

const NoteForm: React.FC<NoteFormProps> = ({ onSubmit, editingNote, onCancel }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (editingNote) {
            setTitle(editingNote.title);
            setDescription(editingNote.description);
        }
    }, [editingNote]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !description.trim()) return;

        setIsSubmitting(true);
        try {
            await onSubmit({ title: title.trim(), description: description.trim() });
            setTitle('');
            setDescription('');
        } catch (error) {
            console.error('Error submitting note:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCancel = () => {
        setTitle('');
        setDescription('');
        if (onCancel) onCancel();
    };

    return (
        <div className="card p-6 mb-8 animate-slide-up">
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                {editingNote ? '✏️ Edit Note' : '📝 Create New Note'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-2">
                        Title
                    </label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter note title..."
                        className="input-field"
                        required
                        maxLength={100}
                    />
                </div>
                <div>
                    <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
                        Description
                    </label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Enter note description..."
                        className="input-field min-h-[120px] resize-y"
                        required
                        rows={5}
                    />
                </div>
                <div className="flex gap-3 pt-2">
                    <button
                        type="submit"
                        disabled={isSubmitting || !title.trim() || !description.trim()}
                        className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                        {isSubmitting ? (
                            <span className="flex items-center justify-center">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                {editingNote ? 'Updating...' : 'Creating...'}
                            </span>
                        ) : (
                            <span>{editingNote ? '💾 Update Note' : '➕ Add Note'}</span>
                        )}
                    </button>
                    {editingNote && (
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="btn-secondary"
                        >
                            ❌ Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default NoteForm;
