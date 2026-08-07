import { API_KEYS } from "../utils/constants";

/**
 * Fetch YouTube videos based on a search query.
 * @param {string} query - The search query (e.g., "Ganga Aarti Varanasi")
 * @param {number} maxResults - Number of videos to fetch
 * @returns {Promise<Array>} Array of video objects
 */
export const searchYouTubeVideos = async (query, maxResults = 2) => {
  if (!API_KEYS.YOUTUBE) {
    console.warn("YouTube API key is missing");
    return [];
  }

  try {
    const url = new URL("https://www.googleapis.com/youtube/v3/search");
    url.searchParams.append("part", "snippet");
    url.searchParams.append("q", query);
    url.searchParams.append("type", "video");
    url.searchParams.append("maxResults", maxResults);
    url.searchParams.append("key", API_KEYS.YOUTUBE);

    const response = await fetch(url.toString());
    
    if (!response.ok) {
      console.error("YouTube API error:", response.status, response.statusText);
      return [];
    }

    const data = await response.json();
    return data.items || [];
  } catch (error) {
    console.error("Failed to fetch YouTube videos:", error);
    return [];
  }
};
