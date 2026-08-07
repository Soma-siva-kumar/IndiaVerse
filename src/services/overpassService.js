export const getNearbyPOIs = async (lat, lon, radius = 5000, type = 'tourism') => {
  try {
    const query = `
      [out:json][timeout:25];
      (
        node["tourism"](around:${radius},${lat},${lon});
        way["tourism"](around:${radius},${lat},${lon});
        relation["tourism"](around:${radius},${lat},${lon});
        node["historic"](around:${radius},${lat},${lon});
        way["historic"](around:${radius},${lat},${lon});
        relation["historic"](around:${radius},${lat},${lon});
      );
      out center;
    `;
    
    const url = `https://overpass-api.de/api/interpreter`;
    const response = await fetch(url, {
      method: 'POST',
      body: query
    });
    
    const data = await response.json();
    
    return data.elements.filter(el => el.tags && el.tags.name).map(el => ({
      id: el.id,
      type: el.tags.tourism || el.tags.historic || 'poi',
      name: el.tags.name,
      coords: el.type === 'node' ? [el.lat, el.lon] : [el.center.lat, el.center.lon],
      tags: el.tags
    }));
  } catch (error) {
    console.error('Error fetching POIs from Overpass:', error);
    return [];
  }
};
