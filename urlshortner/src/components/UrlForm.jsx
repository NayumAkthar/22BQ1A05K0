// src/components/UrlForm.jsx
import React, { useState } from 'react';
import { 
  TextField, 
  Button, 
  Grid, 
  Paper, 
  Typography, 
  Box,
  Alert,
  IconButton,
  Collapse
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { logAction } from '../utils/loggingMiddleware';
import { validateUrl, generateShortCode, isShortCodeValid } from '../utils/urlUtils';

export default function UrlForm({ onShorten, maxUrls = 5 }) {
  const [urls, setUrls] = useState([{ longUrl: '', validity: 30, shortCode: '' }]);
  const [error, setError] = useState('');
  const [openError, setOpenError] = useState(false);

  const handleInputChange = (index, field, value) => {
    const newUrls = [...urls];
    newUrls[index][field] = value;
    setUrls(newUrls);
  };

  const addUrlField = () => {
    if (urls.length >= maxUrls) return;
    setUrls([...urls, { longUrl: '', validity: 30, shortCode: '' }]);
    logAction('ADD_URL_FIELD', { currentCount: urls.length });
  };

  const removeUrlField = (index) => {
    if (urls.length <= 1) return;
    const newUrls = urls.filter((_, i) => i !== index);
    setUrls(newUrls);
    logAction('REMOVE_URL_FIELD', { index });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setOpenError(false);

    // Validate all URLs
    for (let i = 0; i < urls.length; i++) {
      const { longUrl, validity, shortCode } = urls[i];
      
      if (!longUrl.trim()) {
        setError(`URL at position ${i + 1} cannot be empty`);
        setOpenError(true);
        return;
      }

      if (!validateUrl(longUrl)) {
        setError(`URL at position ${i + 1} is invalid`);
        setOpenError(true);
        return;
      }

      if (shortCode && !isShortCodeValid(shortCode)) {
        setError(`Shortcode at position ${i + 1} is invalid. It must be 4-10 alphanumeric characters`);
        setOpenError(true);
        return;
      }

      if (isNaN(validity) ){
        setError(`Validity at position ${i + 1} must be a number`);
        setOpenError(true);
        return;
      }
    }

    // Generate short codes for empty ones
    const processedUrls = urls.map(url => ({
      ...url,
      shortCode: url.shortCode || generateShortCode(),
      validity: parseInt(url.validity) || 30
    }));

    logAction('SUBMIT_URLS', { count: processedUrls.length });
    onShorten(processedUrls);
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Shorten URLs
      </Typography>
      
      <Collapse in={openError}>
        <Alert
          severity="error"
          action={
            <IconButton
              aria-label="close"
              color="inherit"
              size="small"
              onClick={() => setOpenError(false)}
            >
              <CloseIcon fontSize="inherit" />
            </IconButton>
          }
          sx={{ mb: 2 }}
        >
          {error}
        </Alert>
      </Collapse>

      <form onSubmit={handleSubmit}>
        {urls.map((url, index) => (
          <Grid container spacing={2} key={index} sx={{ mb: 2 }}>
            <Grid item xs={12} sm={5}>
              <TextField
                fullWidth
                label="Long URL"
                variant="outlined"
                value={url.longUrl}
                onChange={(e) => handleInputChange(index, 'longUrl', e.target.value)}
                placeholder="https://example.com"
              />
            </Grid>
            <Grid item xs={6} sm={2}>
              <TextField
                fullWidth
                label="Validity (mins)"
                variant="outlined"
                type="number"
                value={url.validity}
                onChange={(e) => handleInputChange(index, 'validity', e.target.value)}
                inputProps={{ min: 1 }}
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <TextField
                fullWidth
                label="Custom shortcode (optional)"
                variant="outlined"
                value={url.shortCode}
                onChange={(e) => handleInputChange(index, 'shortCode', e.target.value)}
                placeholder="Leave blank for auto"
              />
            </Grid>
            <Grid item xs={12} sm={2} sx={{ display: 'flex', alignItems: 'center' }}>
              {urls.length > 1 && (
                <Button 
                  variant="outlined" 
                  color="error"
                  onClick={() => removeUrlField(index)}
                >
                  Remove
                </Button>
              )}
            </Grid>
          </Grid>
        ))}

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
          <Button 
            variant="outlined" 
            onClick={addUrlField}
            disabled={urls.length >= maxUrls}
          >
            Add URL ({urls.length}/{maxUrls})
          </Button>
          <Button variant="contained" type="submit">
            Shorten URLs
          </Button>
        </Box>
      </form>
    </Paper>
  );
}