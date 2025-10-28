# 📚 Book Inventory Management System

A full-stack web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) for managing a book inventory with a modern, responsive user interface.

![Book Inventory Demo](https://img.shields.io/badge/MERN-Stack-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)

## ✨ Features

### 📖 Core Functionality
- **CRUD Operations**: Create, Read, Update, and Delete books
- **Real-time Updates**: UI updates automatically after each operation
- **Search & Filter**: Search books by title, author, or genre
- **Inventory Statistics**: View total books, out-of-stock, and low-stock items

### 🎨 User Interface
- **Material-UI Design**: Modern, clean, and responsive interface
- **Dark/Light Mode**: Toggle between themes with persistence
- **Toast Notifications**: Success and error messages for all operations
- **Mobile Responsive**: Optimized for all screen sizes
- **Loading States**: Visual feedback during API operations

### 📊 Advanced Features
- **Stock Management**: Track inventory levels with visual indicators
- **Genre Categories**: Predefined genre chips for easy selection
- **Price Formatting**: Currency formatting for book prices
- **Date Tracking**: Creation and update timestamps
- **Statistics Dashboard**: Overview of inventory metrics
- **Error Handling**: Comprehensive error management and user feedback

## 🏗️ Project Structure

```
book-inventory-app/
├── backend/
│   ├── models/
│   │   └── Book.js                 # MongoDB Book schema
│   ├── routes/
│   │   └── bookRoutes.js          # API endpoints for CRUD operations
│   ├── server.js                  # Express server setup
│   ├── package.json               # Backend dependencies
│   └── .env                       # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddBookForm.jsx    # Form to add new books
│   │   │   ├── BookList.jsx       # Table displaying all books
│   │   │   ├── EditBookModal.jsx  # Modal for editing books
│   │   │   └── DeleteConfirmationPopup.jsx # Delete confirmation
│   │   ├── App.jsx                # Main React component
│   │   ├── api.js                 # Axios API configuration
│   │   └── index.js               # React entry point
│   ├── public/
│   │   └── index.html             # HTML template
│   └── package.json               # Frontend dependencies
└── README.md                      # Project documentation
```

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (local installation)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd book-inventory-app
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (if not exists)
# The .env file should contain:
# NODE_ENV=development
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/book_inventory

# Start MongoDB service (Windows)
net start MongoDB

# Start the backend server
npm run dev
# or
npm start
```

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

The frontend will open automatically at `http://localhost:3000`

## 🔧 API Endpoints

### Books API (`/api/books`)

| Method | Endpoint | Description | Body Parameters |
|--------|----------|-------------|-----------------|
| `GET` | `/api/books` | Get all books | Query: `search`, `genre`, `author` |
| `POST` | `/api/books` | Add a new book | `title`, `author`, `genre`, `price`, `stock`, `publishedYear` |
| `GET` | `/api/books/:id` | Get book by ID | - |
| `PUT` | `/api/books/:id` | Update a book | `title`, `author`, `genre`, `price`, `stock`, `publishedYear` |
| `DELETE` | `/api/books/:id` | Delete a book | - |
| `GET` | `/api/books/stats/summary` | Get inventory statistics | - |

### Health Check
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Server health check |

### Example API Responses

#### GET /api/books
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "64f123456789abcdef123456",
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "genre": "Fiction",
      "price": 12.99,
      "stock": 15,
      "publishedYear": 1925,
      "createdAt": "2023-09-01T10:30:00.000Z"
    }
  ]
}
```

#### POST /api/books
```json
{
  "title": "To Kill a Mockingbird",
  "author": "Harper Lee",
  "genre": "Fiction",
  "price": 14.99,
  "stock": 8,
  "publishedYear": 1960
}
```

## 📱 Component Documentation

### AddBookForm.jsx
- **Purpose**: Modal form for adding new books
- **Features**: Validation, genre chips, toast notifications
- **Props**: `open`, `onClose`, `onBookAdded`

### BookList.jsx
- **Purpose**: Display books in a table with search and statistics
- **Features**: Pagination, search, stock indicators, statistics cards
- **Props**: `books`, `onEditBook`, `onDeleteBook`, `loading`, `searchTerm`, `onSearchChange`

### EditBookModal.jsx
- **Purpose**: Modal for editing existing books
- **Features**: Pre-filled form, validation, metadata display
- **Props**: `open`, `onClose`, `book`, `onBookUpdated`

### DeleteConfirmationPopup.jsx
- **Purpose**: Confirmation dialog before deleting books
- **Features**: Book details display, warning alerts
- **Props**: `open`, `onClose`, `book`, `onConfirmDelete`, `loading`

## 🎨 Styling and Theming

The application uses Material-UI with a custom theme:

### Theme Configuration
- **Primary Color**: Blue (`#2563eb`)
- **Secondary Color**: Purple (`#7c3aed`)
- **Typography**: Inter font family
- **Dark Mode**: Automatic theme switching
- **Responsive Design**: Mobile-first approach

### Custom Components
- Gradient buttons for primary actions
- Custom card designs with elevated shadows
- Animated loading states
- Toast notifications with theme-aware styling

## 🗄️ Database Schema

### Book Model (MongoDB)

```javascript
{
  title: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: String,
    required: true,
    trim: true
  },
  genre: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  stock: {
    type: Number,
    default: 0,
    min: 0
  },
  publishedYear: {
    type: Number,
    min: 1000,
    max: currentYear
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}
```

## 🚦 Development Scripts

### Backend Scripts
```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
```

### Frontend Scripts
```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
npm run eject      # Eject from Create React App
```

## 🔒 Environment Variables

Create a `.env` file in the backend directory:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/book_inventory

# For production with MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/book_inventory
```

## 🐛 Troubleshooting

### Common Issues

#### 1. MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Make sure MongoDB is running
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

#### 2. Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Solution**: Kill the process using port 5000 or change the port in `.env`
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

#### 3. CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution**: Ensure the backend CORS configuration includes your frontend URL

#### 4. Module Not Found Error
```
Cannot resolve module 'axios'
```
**Solution**: Install missing dependencies
```bash
npm install
```

## 🚀 Deployment

### Backend Deployment (Heroku/Railway)

1. Create a production MongoDB database (MongoDB Atlas)
2. Update environment variables
3. Deploy to your preferred platform

### Frontend Deployment (Netlify/Vercel)

1. Build the React app: `npm run build`
2. Deploy the `build` folder
3. Configure environment variables for production API URL

### Environment Variables for Production

```env
REACT_APP_API_URL=https://your-backend-url.com/api
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Material-UI](https://mui.com/) for the amazing component library
- [React Hot Toast](https://react-hot-toast.com/) for notifications
- [Axios](https://axios-http.com/) for HTTP requests
- [MongoDB](https://www.mongodb.com/) for the database
- [Express.js](https://expressjs.com/) for the backend framework

## 📞 Support

If you have any questions or run into issues, please:

1. Check the troubleshooting section above
2. Search existing issues in the repository
3. Create a new issue with detailed information

---

**Happy coding! 📚✨**