// src/components/UrlStats.jsx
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
  Box,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { formatDistanceToNow, format } from 'date-fns';
import { isUrlExpired } from '../utils/urlUtils';

export default function UrlStats({ urls }) {
  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5" gutterBottom>
        URL Statistics
      </Typography>
      
      {urls.map((url, index) => (
        <Paper key={index} elevation={3} sx={{ p: 3, mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="h6">
              <a href={url.longUrl} target="_blank" rel="noopener noreferrer">
                {url.longUrl}
              </a>
            </Typography>
            <Chip 
              label={`${url.clicks || 0} clicks`} 
              color="primary" 
              variant="outlined"
            />
          </Box>
          
          <Typography variant="subtitle1" gutterBottom>
            Short URL: <a href={`/${url.shortCode}`} target="_blank" rel="noopener noreferrer">
              {`${window.location.hostname}/${url.shortCode}`}
            </a>
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
            <Typography variant="body2">
              Created: {format(new Date(url.createdAt), 'PPpp')}
            </Typography>
            <Typography variant="body2" color={isUrlExpired(url.expiry) ? "error" : "textPrimary"}>
              {isUrlExpired(url.expiry) 
                ? `Expired on ${format(new Date(url.expiry), 'PPpp')}`
                : `Expires in ${formatDistanceToNow(new Date(url.expiry))}`
              }
            </Typography>
          </Box>
          
          {url.clicks > 0 ? (
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography>Click Details ({url.clicks})</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Timestamp</TableCell>
                        <TableCell>Source</TableCell>
                        <TableCell>Location</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {url.clickDetails?.map((click, i) => (
                        <TableRow key={i}>
                          <TableCell>{format(new Date(click.timestamp), 'PPpp')}</TableCell>
                          <TableCell>
                            {click.source === 'Direct' ? 
                              'Direct' : 
                              <a href={click.source} target="_blank" rel="noopener noreferrer">
                                {new URL(click.source).hostname}
                              </a>
                            }
                          </TableCell>
                          <TableCell>{click.location}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </AccordionDetails>
            </Accordion>
          ) : (
            <Typography variant="body2" color="text.secondary">
              No clicks yet
            </Typography>
          )}
        </Paper>
      ))}
    </Box>
  );
}