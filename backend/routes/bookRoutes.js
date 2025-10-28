const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// @route   POST /api/books
// @desc    Add a new book
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { title, author, genre, price, stock, publishedYear } = req.body;

    // Validation
    if (!title || !author || !genre || !price) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, author, genre, and price'
      });
    }

    const newBook = new Book({
      title,
      author,
      genre,
      price,
      stock: stock || 0,
      publishedYear
    });

    const savedBook = await newBook.save();
    
    res.status(201).json({
      success: true,
      message: 'Book added successfully',
      data: savedBook
    });
  } catch (error) {
    console.error('Error adding book:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while adding book',
      error: error.message
    });
  }
});

// @route   GET /api/books
// @desc    Get all books
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { search, genre, author } = req.query;
    let query = {};

    // Add search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by genre
    if (genre) {
      query.genre = { $regex: genre, $options: 'i' };
    }

    // Filter by author
    if (author) {
      query.author = { $regex: author, $options: 'i' };
    }

    const books = await Book.find(query).sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching books',
      error: error.message
    });
  }
});

// @route   GET /api/books/:id
// @desc    Get a single book by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: book
    });
  } catch (error) {
    console.error('Error fetching book:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching book',
      error: error.message
    });
  }
});

// @route   PUT /api/books/:id
// @desc    Update a book's details
// @access  Public
router.put('/:id', async (req, res) => {
  try {
    const { title, author, genre, price, stock, publishedYear } = req.body;

    const book = await Book.findById(req.params.id);
    
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    // Update fields
    if (title) book.title = title;
    if (author) book.author = author;
    if (genre) book.genre = genre;
    if (price !== undefined) book.price = price;
    if (stock !== undefined) book.stock = stock;
    if (publishedYear) book.publishedYear = publishedYear;

    const updatedBook = await book.save();
    
    res.status(200).json({
      success: true,
      message: 'Book updated successfully',
      data: updatedBook
    });
  } catch (error) {
    console.error('Error updating book:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating book',
      error: error.message
    });
  }
});

// @route   DELETE /api/books/:id
// @desc    Delete a book
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    await Book.findByIdAndDelete(req.params.id);
    
    res.status(200).json({
      success: true,
      message: 'Book deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting book:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting book',
      error: error.message
    });
  }
});

// @route   GET /api/books/stats/summary
// @desc    Get book inventory statistics
// @access  Public
router.get('/stats/summary', async (req, res) => {
  try {
    const totalBooks = await Book.countDocuments();
    const outOfStockBooks = await Book.countDocuments({ stock: 0 });
    const lowStockBooks = await Book.countDocuments({ stock: { $lte: 5, $gt: 0 } });
    
    const genres = await Book.distinct('genre');
    const authors = await Book.distinct('author');
    
    res.status(200).json({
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
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching statistics',
      error: error.message
    });
  }
});

module.exports = router;