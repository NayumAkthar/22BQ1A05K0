// src/components/UrlList.jsx
import React from 'react';
import { 
  Paper, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Typography,
  Button,
  Link
} from '@mui/material';
import { formatDistanceToNow } from 'date-fns';
import { logAction } from '../utils/loggingMiddleware';

export default function UrlList({ urls, onRedirect }) {
  const handleCopy = (shortUrl) => {
    navigator.clipboard.writeText(shortUrl);
    logAction('COPY_SHORT_URL', { shortUrl });
  };

  const handleRedirect = (shortCode) => {
    logAction('CLICK_SHORT_URL', { shortCode });
    onRedirect(shortCode);
  };

  return (
    <TableContainer component={Paper} sx={{ mt: 2 }}>
      <Typography variant="h6" sx={{ p: 2 }}>
        Your Shortened URLs
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Original URL</TableCell>
            <TableCell>Short URL</TableCell>
            <TableCell>Expires</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {urls.map((url, index) => (
            <TableRow key={index}>
              <TableCell sx={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                <Link href={url.longUrl} target="_blank" rel="noopener">
                  {url.longUrl}
                </Link>
              </TableCell>
              <TableCell>
                <Link 
                  href={`/${url.shortCode}`} 
                  onClick={(e) => {
                    e.preventDefault();
                    handleRedirect(url.shortCode);
                  }}
                >
                  {`${window.location.hostname}/${url.shortCode}`}
                </Link>
              </TableCell>
              <TableCell>
                {formatDistanceToNow(new Date(url.expiry))} from now
              </TableCell>
              <TableCell>
                <Button 
                  size="small" 
                  onClick={() => handleCopy(`${window.location.hostname}/${url.shortCode}`)}
                >
                  Copy
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}