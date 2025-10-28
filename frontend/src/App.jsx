import React, { useState, useEffect } from 'react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Container,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Fab,
  Switch,
  FormControlLabel,
  alpha,
  CircularProgress,
  Alert,
  Collapse
} from '@mui/material';
import {
  Add,
  MenuBook,
  Refresh,
  DarkMode,
  LightMode,
  CloudOff
} from '@mui/icons-material';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';

import BookList from './components/BookList';
import AddBookForm from './components/AddBookForm';
import EditBookModal from './components/EditBookModal';
import DeleteConfirmationPopup from './components/DeleteConfirmationPopup';
import { bookAPI } from './api';

function App() {
  // State management
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  
  // Modal states
  const [addBookOpen, setAddBookOpen] = useState(false);
  const [editBookOpen, setEditBookOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [connectionError, setConnectionError] = useState(false);

  // Theme configuration
  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#2563eb',
        light: '#3b82f6',
        dark: '#1d4ed8',
      },
      secondary: {
        main: '#7c3aed',
        light: '#8b5cf6',
        dark: '#6d28d9',
      },
      background: {
        default: darkMode ? '#0f172a' : '#f8fafc',
        paper: darkMode ? '#1e293b' : '#ffffff',
      },
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h4: {
        fontWeight: 700,
      },
      h6: {
        fontWeight: 600,
      },
    },
    shape: {
      borderRadius: 8,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: 8,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
          },
        },
      },
    },
  });

  // Fetch books from API
  const fetchBooks = async (showLoadingIndicator = true) => {
    if (showLoadingIndicator) setLoading(true);
    setConnectionError(false);
    
    try {
      const response = await bookAPI.getAllBooks();
      if (response.success) {
        setBooks(response.data);
        setConnectionError(false);
      } else {
        throw new Error(response.message || 'Failed to fetch books');
      }
    } catch (error) {
      console.error('Error fetching books:', error);
      setConnectionError(true);
      if (error.code === 'ERR_NETWORK') {
        toast.error('Unable to connect to server. Please check if the backend is running.');
      } else {
        toast.error(error.message || 'Failed to load books');
      }
    } finally {
      if (showLoadingIndicator) setLoading(false);
    }
  };

  // Initial data load
  useEffect(() => {
    fetchBooks();
    
    // Health check
    const checkConnection = async () => {
      try {
        await bookAPI.healthCheck();
        setConnectionError(false);
      } catch (error) {
        setConnectionError(true);
      }
    };
    
    checkConnection();
  }, []);

  // Dark mode persistence
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Event handlers
  const handleAddBook = (newBook) => {
    setBooks(prev => [newBook, ...prev]);
    setAddBookOpen(false);
  };

  const handleEditBook = (book) => {
    setSelectedBook(book);
    setEditBookOpen(true);
  };

  const handleBookUpdated = (updatedBook) => {
    setBooks(prev => 
      prev.map(book => 
        book._id === updatedBook._id ? updatedBook : book
      )
    );
    setEditBookOpen(false);
    setSelectedBook(null);
  };

  const handleDeleteBook = (book) => {
    setSelectedBook(book);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = async (bookId) => {
    setDeleteLoading(true);
    
    try {
      const response = await bookAPI.deleteBook(bookId);
      
      if (response.success) {
        setBooks(prev => prev.filter(book => book._id !== bookId));
        toast.success('🗑️ Book deleted successfully');
        setDeleteConfirmOpen(false);
        setSelectedBook(null);
      }
    } catch (error) {
      console.error('Error deleting book:', error);
      toast.error(error.message || 'Failed to delete book');
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleRefresh = () => {
    fetchBooks();
    toast.success('📚 Books refreshed');
  };

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
    toast.success(`${darkMode ? '☀️ Light' : '🌙 Dark'} mode enabled`);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="App">
        {/* Toaster for notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: darkMode ? '#1e293b' : '#ffffff',
              color: darkMode ? '#f1f5f9' : '#0f172a',
              border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            },
          }}
        />

        {/* App Bar */}
        <AppBar 
          position="sticky" 
          elevation={0}
          sx={{ 
            backgroundColor: 'background.paper',
            color: 'text.primary',
            borderBottom: 1,
            borderColor: 'divider'
          }}
        >
          <Toolbar>
            <MenuBook sx={{ mr: 2, color: 'primary.main' }} />
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
              Book Inventory Management
            </Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Button
                variant="outlined"
                startIcon={<Refresh />}
                onClick={handleRefresh}
                disabled={loading}
                size="small"
              >
                Refresh
              </Button>
              
              <FormControlLabel
                control={
                  <Switch
                    checked={darkMode}
                    onChange={toggleDarkMode}
                    icon={<LightMode />}
                    checkedIcon={<DarkMode />}
                  />
                }
                label=""
                sx={{ ml: 1 }}
              />
            </Box>
          </Toolbar>
        </AppBar>

        {/* Connection Error Alert */}
        <Collapse in={connectionError}>
          <Alert 
            severity="error" 
            icon={<CloudOff />}
            sx={{ 
              borderRadius: 0,
              borderBottom: 1,
              borderColor: 'divider'
            }}
            action={
              <Button 
                color="inherit" 
                size="small" 
                onClick={() => fetchBooks()}
                disabled={loading}
              >
                {loading ? <CircularProgress size={16} /> : 'Retry'}
              </Button>
            }
          >
            Unable to connect to the server. Please ensure the backend is running on port 5000.
          </Alert>
        </Collapse>

        {/* Main Content */}
        <Container maxWidth="xl" sx={{ py: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h4" component="h1" fontWeight="bold">
              📚 Book Inventory
            </Typography>
            
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setAddBookOpen(true)}
              size="large"
              sx={{
                px: 3,
                py: 1.5,
                background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
                '&:hover': {
                  background: `linear-gradient(45deg, ${theme.palette.primary.dark} 30%, ${theme.palette.secondary.dark} 90%)`,
                }
              }}
            >
              Add New Book
            </Button>
          </Box>

          {/* Book List */}
          <BookList
            books={books}
            onEditBook={handleEditBook}
            onDeleteBook={handleDeleteBook}
            loading={loading}
            onRefresh={handleRefresh}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        </Container>

        {/* Floating Action Button (Mobile) */}
        <Fab
          color="primary"
          aria-label="add book"
          onClick={() => setAddBookOpen(true)}
          sx={{
            position: 'fixed',
            bottom: 16,
            right: 16,
            display: { xs: 'flex', md: 'none' },
            background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
          }}
        >
          <Add />
        </Fab>

        {/* Modals */}
        <AddBookForm
          open={addBookOpen}
          onClose={() => setAddBookOpen(false)}
          onBookAdded={handleAddBook}
        />

        <EditBookModal
          open={editBookOpen}
          onClose={() => {
            setEditBookOpen(false);
            setSelectedBook(null);
          }}
          book={selectedBook}
          onBookUpdated={handleBookUpdated}
        />

        <DeleteConfirmationPopup
          open={deleteConfirmOpen}
          onClose={() => {
            setDeleteConfirmOpen(false);
            setSelectedBook(null);
          }}
          book={selectedBook}
          onConfirmDelete={handleConfirmDelete}
          loading={deleteLoading}
        />
      </div>
    </ThemeProvider>
  );
}

export default App;