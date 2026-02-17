import axios from 'axios';

const API_URL = '/api/notes';

export interface Note {
    _id?: string;
    title: string;
    description: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    count?: number;
    message?: string;
}

// Get all notes
export const getAllNotes = async (): Promise<Note[]> => {
    try {
        const response = await axios.get<ApiResponse<Note[]>>(API_URL);
        return response.data.data || [];
    } catch (error) {
        console.error('Error fetching notes:', error);
        throw error;
    }
};

// Get single note
export const getNote = async (id: string): Promise<Note> => {
    try {
        const response = await axios.get<ApiResponse<Note>>(`${API_URL}/${id}`);
        return response.data.data!;
    } catch (error) {
        console.error('Error fetching note:', error);
        throw error;
    }
};

// Create note
export const createNote = async (note: Omit<Note, '_id'>): Promise<Note> => {
    try {
        const response = await axios.post<ApiResponse<Note>>(API_URL, note);
        return response.data.data!;
    } catch (error) {
        console.error('Error creating note:', error);
        throw error;
    }
};

// Update note
export const updateNote = async (id: string, note: Partial<Note>): Promise<Note> => {
    try {
        const response = await axios.put<ApiResponse<Note>>(`${API_URL}/${id}`, note);
        return response.data.data!;
    } catch (error) {
        console.error('Error updating note:', error);
        throw error;
    }
};

// Delete note
export const deleteNote = async (id: string): Promise<void> => {
    try {
        await axios.delete(`${API_URL}/${id}`);
    } catch (error) {
        console.error('Error deleting note:', error);
        throw error;
    }
};
