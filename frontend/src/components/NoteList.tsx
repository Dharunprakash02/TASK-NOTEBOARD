import React from 'react';
import NoteCard from './NoteCard';
import type { Note } from '../services/api';

interface NoteListProps {
    notes: Note[];
    onEdit: (note: Note) => void;
    onDelete: (id: string) => void;
}

const NoteList: React.FC<NoteListProps> = ({ notes, onEdit, onDelete }) => {
    if (notes.length === 0) {
        return (
            <div className="text-center py-16 animate-fade-in">
                <div className="inline-block p-8 bg-white rounded-full shadow-lg mb-6">
                    <svg
                        className="w-16 h-16 text-gray-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                    </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">No Notes Yet</h3>
                <p className="text-gray-500">Create your first note to get started! ✨</p>
            </div>
        );
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                    📚 Your Notes{' '}
                    <span className="text-lg font-normal text-gray-500">
                        ({notes.length} {notes.length === 1 ? 'note' : 'notes'})
                    </span>
                </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {notes.map((note) => (
                    <NoteCard
                        key={note._id}
                        note={note}
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                ))}
            </div>
        </div>
    );
};

export default NoteList;
