// Temporary in-memory database for testing without MongoDB
let booksDatabase = [
  {
    _id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Fiction',
    price: 12.99,
    stock: 15,
    publishedYear: 1925,
    createdAt: new Date('2024-01-15T10:30:00.000Z')
  },
  {
    _id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Fiction',
    price: 14.99,
    stock: 8,
    publishedYear: 1960,
    createdAt: new Date('2024-01-16T14:20:00.000Z')
  },
  {
    _id: '3',
    title: '1984',
    author: 'George Orwell',
    genre: 'Dystopian Fiction',
    price: 13.99,
    stock: 0,
    publishedYear: 1949,
    createdAt: new Date('2024-01-17T09:15:00.000Z')
  },
  {
    _id: '4',
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    genre: 'Fiction',
    price: 11.99,
    stock: 22,
    publishedYear: 1951,
    createdAt: new Date('2024-01-18T16:45:00.000Z')
  },
  {
    _id: '5',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    genre: 'Romance',
    price: 10.99,
    stock: 3,
    publishedYear: 1813,
    createdAt: new Date('2024-01-19T11:30:00.000Z')
  }
];

let nextId = 6;

// Mock database operations
const mockDB = {
  // Get all books
  findAll: (query = {}) => {
    let results = [...booksDatabase];
    
    // Apply search filter
    if (query.search) {
      const searchTerm = query.search.toLowerCase();
      results = results.filter(book =>
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.genre.toLowerCase().includes(searchTerm)
      );
    }
    
    // Apply genre filter
    if (query.genre) {
      results = results.filter(book =>
        book.genre.toLowerCase().includes(query.genre.toLowerCase())
      );
    }
    
    // Apply author filter
    if (query.author) {
      results = results.filter(book =>
        book.author.toLowerCase().includes(query.author.toLowerCase())
      );
    }
    
    return results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  // Get book by ID
  findById: (id) => {
    return booksDatabase.find(book => book._id === id);
  },

  // Create new book
  create: (bookData) => {
    const newBook = {
      _id: nextId.toString(),
      ...bookData,
      createdAt: new Date()
    };
    nextId++;
    booksDatabase.push(newBook);
    return newBook;
  },

  // Update book
  updateById: (id, updateData) => {
    const index = booksDatabase.findIndex(book => book._id === id);
    if (index === -1) return null;
    
    booksDatabase[index] = {
      ...booksDatabase[index],
      ...updateData,
      updatedAt: new Date()
    };
    
    return booksDatabase[index];
  },

  // Delete book
  deleteById: (id) => {
    const index = booksDatabase.findIndex(book => book._id === id);
    if (index === -1) return null;
    
    const deletedBook = booksDatabase[index];
    booksDatabase.splice(index, 1);
    return deletedBook;
  },

  // Get statistics
  getStats: () => {
    const totalBooks = booksDatabase.length;
    const outOfStockBooks = booksDatabase.filter(book => book.stock === 0).length;
    const lowStockBooks = booksDatabase.filter(book => book.stock > 0 && book.stock <= 5).length;
    const genres = [...new Set(booksDatabase.map(book => book.genre))];
    const authors = [...new Set(booksDatabase.map(book => book.author))];
    
    return {
      totalBooks,
      outOfStockBooks,
      lowStockBooks,
      totalGenres: genres.length,
      totalAuthors: authors.length,
      genres,
      authors
    };
  }
};

module.exports = mockDB;