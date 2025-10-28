const express = require('express');
const router = express.Router();
const mockDB = require('../mockDatabase');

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

    const newBook = mockDB.create({
      title,
      author,
      genre,
      price: Number(price),
      stock: stock || 0,
      publishedYear: publishedYear ? Number(publishedYear) : undefined
    });
    
    res.status(201).json({
      success: true,
      message: 'Book added successfully',
      data: newBook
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
    const books = mockDB.findAll({ search, genre, author });
    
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
    const book = mockDB.findById(req.params.id);
    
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

    const updatedBook = mockDB.updateById(req.params.id, {
      title,
      author,
      genre,
      price: price ? Number(price) : undefined,
      stock: stock !== undefined ? Number(stock) : undefined,
      publishedYear: publishedYear ? Number(publishedYear) : undefined
    });
    
    if (!updatedBook) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    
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
    const deletedBook = mockDB.deleteById(req.params.id);
    
    if (!deletedBook) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    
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
    const stats = mockDB.getStats();
    
    res.status(200).json({
      success: true,
      data: stats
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