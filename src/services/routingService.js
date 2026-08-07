export const getRoute = async (start, end, mode = 'driving') => {
  try {
    const profile = mode === 'driving' ? 'car' : (mode === 'walking' ? 'foot' : 'bike');
    // start and end are [lat, lon], OSRM expects [lon, lat]
    const url = `https://router.project-osrm.org/route/v1/${profile}/${start[1]},${start[0]};${end[1]},${end[0]}?overview=full&geometries=geojson`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.code !== 'Ok') {
      console.error('OSRM Route Error:', data);
      throw new Error('No route found');
    }
    
    // OSRM returns [lon, lat], leaflet needs [lat, lon]
    const coordinates = data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]);
    
    return {
      coordinates,
      distance: data.routes[0].distance,
      duration: data.routes[0].duration
    };
  } catch (error) {
    console.error('Error fetching route:', error);
    return { coordinates: [], distance: 0, duration: 0 };
  }
};
