import React from 'react';
import type { Note } from '../services/api';

interface NoteCardProps {
    note: Note;
    onEdit: (note: Note) => void;
    onDelete: (id: string) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onEdit, onDelete }) => {
    const formatDate = (dateString?: string) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="card p-6 animate-fade-in hover:scale-[1.02] transition-transform">
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-gray-800 flex-1 pr-4 break-words">
                    {note.title}
                </h3>
                <div className="flex gap-2 flex-shrink-0">
                    <button
                        onClick={() => onEdit(note)}
                        className="p-2 hover:bg-blue-50 rounded-lg transition-colors group"
                        title="Edit note"
                    >
                        <svg
                            className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            />
                        </svg>
                    </button>
                    <button
                        onClick={() => {
                            if (window.confirm('Are you sure you want to delete this note?')) {
                                onDelete(note._id!);
                            }
                        }}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                        title="Delete note"
                    >
                        <svg
                            className="w-5 h-5 text-red-600 group-hover:scale-110 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                        </svg>
                    </button>
                </div>
            </div>

            <p className="text-gray-600 mb-4 whitespace-pre-wrap break-words leading-relaxed">
                {note.description}
            </p>

            <div className="flex items-center text-xs text-gray-500 border-t border-gray-100 pt-3">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>
                    {note.updatedAt && note.createdAt !== note.updatedAt ? (
                        <>Updated: {formatDate(note.updatedAt)}</>
                    ) : (
                        <>Created: {formatDate(note.createdAt)}</>
                    )}
                </span>
            </div>
        </div>
    );
};

export default NoteCard;
