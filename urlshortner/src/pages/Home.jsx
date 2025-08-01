// src/pages/Home.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import UrlForm from '../components/UrlForm';
import UrlList from '../components/UrlList';
import { logAction } from '../utils/loggingMiddleware';
import { isUrlExpired } from '../utils/urlUtils'; // Add this import

export default function Home() {
  const [urls, setUrls] = useState([]);
  const { shortCode } = useParams();

  const getLocationData = async () => {
    try {
      const response = await fetch('https://ipapi.co/json/');
      const data = await response.json();
      return {
        country: data.country_name,
        region: data.region,
        city: data.city
      };
    } catch (error) {
      return {
        country: 'Unknown',
        region: 'Unknown',
        city: 'Unknown'
      };
    }
  };

  const handleRedirect = useCallback(async (shortCode) => {
    const url = urls.find(u => u.shortCode === shortCode);
    
    if (!url) {
      logAction('REDIRECT_FAILED', { reason: 'URL not found', shortCode });
      return;
    }

    if (isUrlExpired(url.expiry)) {
      logAction('REDIRECT_FAILED', { reason: 'URL expired', shortCode });
      alert('This shortened URL has expired');
      return;
    }

    // Get location data
    const location = await getLocationData();
    
    // Update click data
    const updatedUrls = urls.map(u => {
      if (u.shortCode === shortCode) {
        const clickDetails = {
          timestamp: new Date().toISOString(),
          source: document.referrer || 'Direct',
          location: `${location.city}, ${location.region}, ${location.country}`
        };
        return {
          ...u,
          clicks: (u.clicks || 0) + 1,
          clickDetails: [...(u.clickDetails || []), clickDetails]
        };
      }
      return u;
    });

    setUrls(updatedUrls);
    localStorage.setItem('shortenedUrls', JSON.stringify(updatedUrls));
    logAction('REDIRECT', { shortCode, longUrl: url.longUrl });
    
    window.location.href = url.longUrl;
  }, [urls]);

  // ... rest of the component


  useEffect(() => {
    // Load previously shortened URLs from localStorage
    const savedUrls = JSON.parse(localStorage.getItem('shortenedUrls')) || [];
    setUrls(savedUrls);
    logAction('PAGE_LOAD', { page: 'Home', urlCount: savedUrls.length });

    // Handle redirection if shortCode is present in URL
    if (shortCode) {
      handleRedirect(shortCode);
    }
  }, [shortCode, handleRedirect]);

  const handleShorten = (urlData) => {
    const now = new Date();
    const newUrls = urlData.map(data => ({
      longUrl: data.longUrl,
      shortCode: data.shortCode,
      createdAt: now.toISOString(),
      expiry: new Date(now.getTime() + data.validity * 60000).toISOString(),
      clicks: 0,
      clickDetails: []
    }));

    const updatedUrls = [...urls, ...newUrls];
    setUrls(updatedUrls);
    localStorage.setItem('shortenedUrls', JSON.stringify(updatedUrls));
    logAction('URLS_SHORTENED', { count: newUrls.length });
  };

  return (
    <div>
      <UrlForm onShorten={handleShorten} />
      {urls.length > 0 && <UrlList urls={urls} onRedirect={handleRedirect} />}
    </div>
  );
}