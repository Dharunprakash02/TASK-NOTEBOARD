# MERN ThinkerBoard

A full-stack note-taking application built with MongoDB, Express, React, Node.js, and Tailwind CSS.

## 🚀 Features

- ✨ Create, read, update, and delete notes
- 🎨 Beautiful, modern UI with Tailwind CSS
- 📱 Responsive design for all devices
- ⚡ Fast and optimized with Vite
- 🔄 Real-time updates
- 💾 Persistent storage with MongoDB

## 🛠️ Tech Stack

**Frontend:**
- React 18 with TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- Axios (HTTP client)

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS enabled

## 📋 Prerequisites

Before running this application, make sure you have the following installed:
- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

## 🔧 Installation & Setup

### 1. Clone or navigate to the project directory

```bash
cd d:\PROJECTS\proto\mern-thinkerboard
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Configure environment variables (optional)
# Edit .env file to change MongoDB URI or PORT if needed
# Default: mongodb://localhost:27017/thinkerboard

# Start the backend server
npm run dev
```

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will start on `http://localhost:5173`

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | Get all notes |
| GET | `/api/notes/:id` | Get a single note |
| POST | `/api/notes` | Create a new note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

## 🎯 Usage

1. Make sure MongoDB is running (local or Atlas)
2. Start the backend server: `cd backend && npm run dev`
3. Start the frontend server: `cd frontend && npm run dev`
4. Open browser and navigate to `http://localhost:5173`
5. Start creating notes!

## 📁 Project Structure

```
mern-thinkerboard/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB configuration
│   ├── controllers/
│   │   └── noteController.js  # Note CRUD logic
│   ├── models/
│   │   └── Note.js            # Note schema
│   ├── routes/
│   │   └── noteRoutes.js      # API routes
│   ├── .env                   # Environment variables
│   ├── package.json
│   └── server.js              # Express server entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── NoteCard.tsx   # Individual note card
│   │   │   ├── NoteForm.tsx   # Create/edit form
│   │   │   └── NoteList.tsx   # Notes grid display
│   │   ├── services/
│   │   │   └── api.ts         # API service layer
│   │   ├── App.tsx            # Main app component
│   │   ├── main.tsx           # React entry point
│   │   └── index.css          # Tailwind styles
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.ts
│
└── README.md
```

## 🎨 Features Overview

### Note Management
- **Create Notes**: Add new notes with title and description
- **View Notes**: See all notes in a beautiful grid layout
- **Edit Notes**: Update existing notes with ease
- **Delete Notes**: Remove notes with confirmation dialog

### UI/UX
- Modern gradient design with smooth animations
- Responsive grid layout (1 column on mobile, 2 on tablet, 3 on desktop)
- Hover effects and micro-interactions
- Loading states and error handling
- Empty state with helpful message

## 🔒 Environment Variables

Backend `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/thinkerboard
```

For MongoDB Atlas, use:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/thinkerboard
```

## 🐛 Troubleshooting

**Backend not connecting to MongoDB:**
- Ensure MongoDB is running locally (`mongod` command)
- Or check your MongoDB Atlas connection string
- Verify network connectivity

**Frontend can't reach backend:**
- Ensure backend server is running on port 5000
- Check Vite proxy configuration in `vite.config.ts`
- Verify CORS is enabled in backend

**Dependencies installation fails:**
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

## 📝 License

This project is open source and available for personal and educational use.

## 👨‍💻 Development

To build for production:

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

Enjoy using ThinkerBoard! 💡✨
