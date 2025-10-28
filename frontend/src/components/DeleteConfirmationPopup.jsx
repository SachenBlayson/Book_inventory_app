import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
  Divider,
  Alert
} from '@mui/material';
import {
  Warning,
  Delete,
  MenuBook,
  Person,
  Category,
  AttachMoney,
  Inventory
} from '@mui/icons-material';

const DeleteConfirmationPopup = ({ open, onClose, book, onConfirmDelete, loading }) => {
  if (!book) return null;

  const handleDelete = () => {
    onConfirmDelete(book._id);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const getStockStatus = (stock) => {
    if (stock === 0) {
      return { label: 'Out of Stock', color: 'error' };
    } else if (stock <= 5) {
      return { label: 'Low Stock', color: 'warning' };
    } else {
      return { label: 'In Stock', color: 'success' };
    }
  };

  const stockStatus = getStockStatus(book.stock);

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 }
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box display="flex" alignItems="center" gap={1} color="error.main">
          <Warning />
          <Typography variant="h6" component="span">
            Delete Book Confirmation
          </Typography>
        </Box>
      </DialogTitle>
      
      <DialogContent dividers>
        <Alert severity="warning" sx={{ mb: 2 }}>
          <Typography variant="body2">
            This action cannot be undone. The book will be permanently removed from your inventory.
          </Typography>
        </Alert>

        <Typography variant="body1" sx={{ mb: 2 }}>
          Are you sure you want to delete the following book?
        </Typography>

        {/* Book Details Card */}
        <Box 
          sx={{ 
            p: 2, 
            bgcolor: 'grey.50', 
            borderRadius: 1, 
            border: '1px solid',
            borderColor: 'grey.200'
          }}
        >
          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <MenuBook color="primary" fontSize="small" />
            <Typography variant="h6" component="div" noWrap>
              {book.title}
            </Typography>
          </Box>
          
          <Divider sx={{ my: 1 }} />
          
          <Box display="flex" flex-direction="column" gap={1}>
            <Box display="flex" alignItems="center" gap={1}>
              <Person fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                <strong>Author:</strong> {book.author}
              </Typography>
            </Box>
            
            <Box display="flex" alignItems="center" gap={1}>
              <Category fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                <strong>Genre:</strong> {book.genre}
              </Typography>
            </Box>
            
            <Box display="flex" alignItems="center" gap={1}>
              <AttachMoney fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                <strong>Price:</strong> {formatPrice(book.price)}
              </Typography>
            </Box>
            
            <Box display="flex" alignItems="center" gap={1}>
              <Inventory fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                <strong>Stock:</strong> {book.stock}
              </Typography>
              <Chip 
                label={stockStatus.label} 
                color={stockStatus.color} 
                size="small" 
                variant="outlined"
              />
            </Box>
            
            {book.publishedYear && (
              <Typography variant="body2" color="text.secondary">
                <strong>Published:</strong> {book.publishedYear}
              </Typography>
            )}
            
            <Typography variant="caption" color="text.secondary">
              <strong>Added:</strong> {new Date(book.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </Typography>
          </Box>
        </Box>

        {book.stock > 0 && (
          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              Note: This book has {book.stock} items in stock. Deleting it will remove all inventory records.
            </Typography>
          </Alert>
        )}
      </DialogContent>
      
      <DialogActions sx={{ p: 2, gap: 1 }}>
        <Button 
          onClick={onClose} 
          variant="outlined"
          disabled={loading}
          sx={{ minWidth: 100 }}
        >
          Cancel
        </Button>
        <Button 
          onClick={handleDelete}
          variant="contained"
          color="error"
          disabled={loading}
          startIcon={<Delete />}
          sx={{ minWidth: 120 }}
        >
          {loading ? 'Deleting...' : 'Delete Book'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmationPopup;