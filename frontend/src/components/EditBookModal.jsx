import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  Box,
  Typography,
  InputAdornment,
  Chip
} from '@mui/material';
import {
  MenuBook,
  Person,
  Category,
  AttachMoney,
  Inventory,
  CalendarToday,
  Edit
} from '@mui/icons-material';
import toast from 'react-hot-toast';
import { bookAPI } from '../api';

const EditBookModal = ({ open, onClose, book, onBookUpdated }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    price: '',
    stock: '',
    publishedYear: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (book && open) {
      setFormData({
        title: book.title || '',
        author: book.author || '',
        genre: book.genre || '',
        price: book.price?.toString() || '',
        stock: book.stock?.toString() || '',
        publishedYear: book.publishedYear?.toString() || ''
      });
      setErrors({});
    }
  }, [book, open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.author.trim()) {
      newErrors.author = 'Author is required';
    }
    
    if (!formData.genre.trim()) {
      newErrors.genre = 'Genre is required';
    }
    
    if (!formData.price || isNaN(formData.price) || Number(formData.price) <= 0) {
      newErrors.price = 'Please enter a valid price greater than 0';
    }
    
    if (formData.stock && (isNaN(formData.stock) || Number(formData.stock) < 0)) {
      newErrors.stock = 'Stock must be a non-negative number';
    }
    
    if (formData.publishedYear && (isNaN(formData.publishedYear) || Number(formData.publishedYear) < 1000 || Number(formData.publishedYear) > new Date().getFullYear())) {
      newErrors.publishedYear = `Year must be between 1000 and ${new Date().getFullYear()}`;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }
    
    setLoading(true);
    
    try {
      const bookData = {
        title: formData.title.trim(),
        author: formData.author.trim(),
        genre: formData.genre.trim(),
        price: Number(formData.price),
        stock: formData.stock ? Number(formData.stock) : 0,
        publishedYear: formData.publishedYear ? Number(formData.publishedYear) : undefined
      };
      
      const response = await bookAPI.updateBook(book._id, bookData);
      
      if (response.success) {
        toast.success('📚 Book updated successfully!');
        onBookUpdated(response.data);
        handleClose();
      }
    } catch (error) {
      console.error('Error updating book:', error);
      toast.error(error.message || 'Failed to update book');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      title: '',
      author: '',
      genre: '',
      price: '',
      stock: '',
      publishedYear: ''
    });
    setErrors({});
    onClose();
  };

  const popularGenres = ['Fiction', 'Non-Fiction', 'Mystery', 'Romance', 'Science Fiction', 'Biography', 'History', 'Self-Help'];

  if (!book) return null;

  return (
    <Dialog 
      open={open} 
      onClose={handleClose} 
      maxWidth="md" 
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 }
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box display="flex" alignItems="center" gap={1}>
          <Edit color="primary" />
          <Typography variant="h6" component="span">
            Edit Book
          </Typography>
          <Chip 
            label={`ID: ${book._id?.slice(-6) || 'Unknown'}`} 
            size="small" 
            variant="outlined" 
          />
        </Box>
      </DialogTitle>
      
      <form onSubmit={handleSubmit}>
        <DialogContent dividers>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                name="title"
                label="Book Title"
                value={formData.title}
                onChange={handleChange}
                fullWidth
                required
                error={!!errors.title}
                helperText={errors.title}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <MenuBook color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            
            <Grid item xs={12} md={6}>
              <TextField
                name="author"
                label="Author"
                value={formData.author}
                onChange={handleChange}
                fullWidth
                required
                error={!!errors.author}
                helperText={errors.author}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            
            <Grid item xs={12} md={6}>
              <TextField
                name="genre"
                label="Genre"
                value={formData.genre}
                onChange={handleChange}
                fullWidth
                required
                error={!!errors.genre}
                helperText={errors.genre}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Category color="action" />
                    </InputAdornment>
                  ),
                }}
              />
              <Box mt={1} display="flex" flexWrap="wrap" gap={0.5}>
                {popularGenres.map((genre) => (
                  <Chip
                    key={genre}
                    label={genre}
                    size="small"
                    variant="outlined"
                    onClick={() => setFormData(prev => ({ ...prev, genre }))}
                    sx={{ 
                      cursor: 'pointer',
                      '&:hover': { backgroundColor: 'primary.light', color: 'white' }
                    }}
                  />
                ))}
              </Box>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <TextField
                name="price"
                label="Price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                fullWidth
                required
                error={!!errors.price}
                helperText={errors.price}
                inputProps={{
                  min: "0",
                  step: "0.01"
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AttachMoney color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            
            <Grid item xs={12} md={6}>
              <TextField
                name="stock"
                label="Stock Quantity"
                type="number"
                value={formData.stock}
                onChange={handleChange}
                fullWidth
                error={!!errors.stock}
                helperText={errors.stock}
                inputProps={{
                  min: "0"
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Inventory color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            
            <Grid item xs={12} md={6}>
              <TextField
                name="publishedYear"
                label="Published Year"
                type="number"
                value={formData.publishedYear}
                onChange={handleChange}
                fullWidth
                error={!!errors.publishedYear}
                helperText={errors.publishedYear || "Optional"}
                inputProps={{
                  min: "1000",
                  max: new Date().getFullYear()
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CalendarToday color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
          </Grid>

          {/* Show book metadata */}
          <Box mt={2} p={2} bgcolor="grey.50" borderRadius={1}>
            <Typography variant="caption" color="text.secondary" display="block">
              <strong>Created:</strong> {new Date(book.createdAt).toLocaleString()}
            </Typography>
            {book.updatedAt && book.updatedAt !== book.createdAt && (
              <Typography variant="caption" color="text.secondary" display="block">
                <strong>Last Updated:</strong> {new Date(book.updatedAt).toLocaleString()}
              </Typography>
            )}
          </Box>
        </DialogContent>
        
        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button 
            onClick={handleClose} 
            variant="outlined"
            disabled={loading}
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            variant="contained" 
            disabled={loading}
            sx={{ minWidth: 120 }}
          >
            {loading ? 'Updating...' : 'Update Book'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default EditBookModal;