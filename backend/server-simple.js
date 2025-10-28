const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));
app.use(express.json());

// In-memory data store for quick testing
let books = [
  {
    _id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Fiction',
    price: 12.99,
    stock: 15,
    publishedYear: 1925,
    createdAt: new Date().toISOString()
  },
  {
    _id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Fiction',
    price: 14.99,
    stock: 8,
    publishedYear: 1960,
    createdAt: new Date().toISOString()
  }
];

let nextId = 3;

// Routes
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Book Inventory API is running',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/books', (req, res) => {
  res.json({
    success: true,
    count: books.length,
    data: books
  });
});

app.post('/api/books', (req, res) => {
  const { title, author, genre, price, stock, publishedYear } = req.body;
  
  if (!title || !author || !genre || !price) {
    return res.status(400).json({
      success: false,
      message: 'Please provide title, author, genre, and price'
    });
  }

  const newBook = {
    _id: nextId.toString(),
    title,
    author,
    genre,
    price: Number(price),
    stock: stock || 0,
    publishedYear: publishedYear ? Number(publishedYear) : undefined,
    createdAt: new Date().toISOString()
  };

  books.unshift(newBook);
  nextId++;

  res.status(201).json({
    success: true,
    message: 'Book added successfully',
    data: newBook
  });
});

app.put('/api/books/:id', (req, res) => {
  const { id } = req.params;
  const { title, author, genre, price, stock, publishedYear } = req.body;

  const bookIndex = books.findIndex(book => book._id === id);
  
  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Book not found'
    });
  }

  const updatedBook = {
    ...books[bookIndex],
    title: title || books[bookIndex].title,
    author: author || books[bookIndex].author,
    genre: genre || books[bookIndex].genre,
    price: price !== undefined ? Number(price) : books[bookIndex].price,
    stock: stock !== undefined ? Number(stock) : books[bookIndex].stock,
    publishedYear: publishedYear ? Number(publishedYear) : books[bookIndex].publishedYear
  };

  books[bookIndex] = updatedBook;

  res.json({
    success: true,
    message: 'Book updated successfully',
    data: updatedBook
  });
});

app.delete('/api/books/:id', (req, res) => {
  const { id } = req.params;
  const bookIndex = books.findIndex(book => book._id === id);
  
  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Book not found'
    });
  }

  books.splice(bookIndex, 1);

  res.json({
    success: true,
    message: 'Book deleted successfully'
  });
});

app.get('/api/books/stats/summary', (req, res) => {
  const totalBooks = books.length;
  const outOfStockBooks = books.filter(book => book.stock === 0).length;
  const lowStockBooks = books.filter(book => book.stock > 0 && book.stock <= 5).length;
  const genres = [...new Set(books.map(book => book.genre))];
  const authors = [...new Set(books.map(book => book.author))];

  res.json({
    success: true,
    data: {
      totalBooks,
      outOfStockBooks,
      lowStockBooks,
      totalGenres: genres.length,
      totalAuthors: authors.length,
      genres,
      authors
    }
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 API Endpoints:`);
  console.log(`   - Health: http://localhost:${PORT}/api/health`);
  console.log(`   - Books: http://localhost:${PORT}/api/books`);
  console.log(`✅ Backend ready for connections!`);
});

module.exports = app;