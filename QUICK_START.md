# 🚀 Quick Start Guide - Book Inventory Management System

## 📋 Prerequisites Checklist

Before running the application, ensure you have:

- ✅ **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- ✅ **MongoDB** (Community Edition) - [Download here](https://www.mongodb.com/try/download/community)
- ✅ **Git** (optional, for version control) - [Download here](https://git-scm.com/)

## 🏃‍♂️ Quick Start (3 Easy Steps)

### Step 1: Start MongoDB
```bash
# Windows (Run as Administrator)
net start MongoDB

# Alternative: Use MongoDB Compass or start manually
```

### Step 2: Auto Start (Recommended)
**Option A: Double-click the startup script**
- Double-click `start.bat` (Command Prompt version)
- OR double-click `start.ps1` (PowerShell version)

**Option B: Manual Start**
```bash
# Terminal 1 - Backend
cd backend
npm install
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm install
npm start
```

### Step 3: Access the Application
- 🖥️ **Frontend**: http://localhost:3000
- 🗄️ **Backend API**: http://localhost:5000
- 🏥 **Health Check**: http://localhost:5000/api/health

## 🎯 Application Features

### ✨ Core Features
- ➕ **Add Books**: Complete form with validation
- 📋 **View Books**: Responsive table with pagination
- ✏️ **Edit Books**: In-place editing with modal
- 🗑️ **Delete Books**: Confirmation dialog with book details
- 🔍 **Search**: Real-time search by title, author, or genre
- 📊 **Statistics**: Inventory overview dashboard

### 🎨 UI/UX Features
- 🌙 **Dark/Light Mode**: Toggle with persistence
- 📱 **Mobile Responsive**: Works on all screen sizes
- 🔔 **Toast Notifications**: Success/error feedback
- ⚡ **Real-time Updates**: No manual refresh needed
- 🎭 **Material-UI Design**: Modern, professional interface
- 📈 **Loading States**: Visual feedback during operations

## 📖 How to Use

### Adding a New Book
1. Click "Add New Book" button or the floating + button
2. Fill in the required fields (Title, Author, Genre, Price)
3. Optionally add Stock quantity and Published Year
4. Click genre chips for quick selection
5. Click "Add Book" to save

### Managing Books
- **Search**: Use the search bar to filter books
- **Edit**: Click the edit icon (✏️) in the actions column
- **Delete**: Click the delete icon (🗑️) for confirmation dialog
- **Refresh**: Use the refresh button to reload data
- **View Stats**: Check the statistics cards at the top

### Theme & Settings
- **Dark Mode**: Toggle using the switch in the top bar
- **Connection Status**: Monitor server connection in real-time
- **Responsive**: Access on desktop, tablet, or mobile

## 🔧 Troubleshooting

### Common Issues & Solutions

#### ❌ "Unable to connect to server"
```bash
# Solution: Check if backend is running
cd backend
npm run dev

# Should show: "Server running on port 5000"
```

#### ❌ "MongoDB connection error"
```bash
# Solution: Start MongoDB service
net start MongoDB

# Or check if MongoDB is installed and configured
```

#### ❌ "Port already in use"
```bash
# Backend (port 5000)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Frontend (port 3000)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

#### ❌ "Module not found"
```bash
# Solution: Reinstall dependencies
cd backend && npm install
cd frontend && npm install
```

#### ❌ "CORS error"
```bash
# Solution: Ensure backend CORS is configured for localhost:3000
# Check backend/server.js for CORS settings
```

## 📁 Project Structure Overview

```
book-inventory-app/
├── 📁 backend/                 # Express.js API Server
│   ├── 📄 server.js           # Main server file
│   ├── 📁 models/             # MongoDB schemas
│   ├── 📁 routes/             # API endpoints
│   └── 📄 package.json       # Backend dependencies
├── 📁 frontend/               # React.js Application
│   ├── 📁 src/
│   │   ├── 📄 App.jsx        # Main React component
│   │   ├── 📁 components/    # React components
│   │   └── 📄 api.js         # API client
│   └── 📄 package.json       # Frontend dependencies
├── 📄 README.md              # Main documentation
├── 📄 QUICK_START.md         # This guide
├── 📄 start.bat              # Windows startup script
└── 📄 start.ps1              # PowerShell startup script
```

## 🌐 API Endpoints Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/books` | Get all books |
| POST | `/api/books` | Add new book |
| GET | `/api/books/:id` | Get book by ID |
| PUT | `/api/books/:id` | Update book |
| DELETE | `/api/books/:id` | Delete book |
| GET | `/api/books/stats/summary` | Get statistics |

## 🎯 Sample Data

You can test the application with these sample books:

```json
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald", 
  "genre": "Fiction",
  "price": 12.99,
  "stock": 15,
  "publishedYear": 1925
}
```

## 🚀 Production Deployment

### Backend (Heroku/Railway)
1. Create MongoDB Atlas account
2. Update `.env` with Atlas connection string
3. Deploy backend to hosting platform

### Frontend (Netlify/Vercel)  
1. Run `npm run build` in frontend folder
2. Deploy `build` folder to static hosting
3. Set environment variable: `REACT_APP_API_URL=your-backend-url`

## 💡 Tips & Best Practices

- 🔄 **Keep both servers running** for full functionality
- 💾 **Data persists** in MongoDB between sessions
- 🔍 **Use search** to quickly find books in large inventories
- 📱 **Mobile-friendly** - use on any device
- 🌙 **Dark mode** is great for extended use
- 📊 **Statistics** help track your inventory health
- 🔔 **Notifications** confirm all actions

## 🆘 Need Help?

1. **Check the console** for error messages
2. **Verify all prerequisites** are installed
3. **Ensure ports 3000 and 5000** are available
4. **Check MongoDB** is running and accessible
5. **Restart both applications** if issues persist

---

**Happy Book Managing! 📚✨**

*For detailed documentation, see the main README.md file.*