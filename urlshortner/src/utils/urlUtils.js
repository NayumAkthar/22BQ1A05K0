// src/utils/urlUtils.js
export const validateUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch (e) {
    return false;
  }
};
// src/utils/urlUtils.js (add this function)
export const isUrlExpired = (expiryDate) => {
  return new Date(expiryDate) < new Date();
};
export const generateShortCode = () => {
  return Math.random().toString(36).substring(2, 8);
};

export const isShortCodeValid = (shortCode) => {
  return /^[a-zA-Z0-9_-]{4,10}$/.test(shortCode);
};