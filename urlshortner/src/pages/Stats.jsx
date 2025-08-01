// src/pages/Stats.jsx
import React, { useState, useEffect } from 'react';
import UrlStats from '../components/UrlStats';
import { logAction } from '../utils/loggingMiddleware';

export default function Stats() {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    const savedUrls = JSON.parse(localStorage.getItem('shortenedUrls')) || [];
    setUrls(savedUrls);
    logAction('PAGE_LOAD', { page: 'Stats', urlCount: savedUrls.length });
  }, []);

  return (
    <div>
      <UrlStats urls={urls} />
    </div>
  );
}