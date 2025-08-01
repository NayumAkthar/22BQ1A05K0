// src/utils/locationUtils.js
export const getLocationData = async () => {
  try {
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();
    return {
      country: data.country_name,
      region: data.region,
      city: data.city,
      fullLocation: `${data.city}, ${data.region}, ${data.country_name}`
    };
  } catch (error) {
    return {
      country: 'Unknown',
      region: 'Unknown',
      city: 'Unknown',
      fullLocation: 'Unknown location'
    };
  }
};