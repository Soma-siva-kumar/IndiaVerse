import { GoogleGenerativeAI } from "@google/generative-ai";
import toast from "react-hot-toast";

// Initialise Gemini client and log key presence (do not log the key itself)
const GEMINI_KEY = import.meta.env.VITE_GEMINI_API_KEY;
console.log("[ITINERARY] Gemini API key present:", !!GEMINI_KEY);
const genAI = new GoogleGenerativeAI(GEMINI_KEY);

// Determine model name (allow override via env)
const MODEL_NAME = import.meta.env.VITE_GEMINI_MODEL || "gemini-1.5-flash";
const model = genAI.getGenerativeModel({
  model: MODEL_NAME,
  generationConfig: {
    temperature: 0.9,
    topP: 0.95,
    topK: 40,
  },
});

export async function generateItinerary(params) {
  const { state, startDate, endDate, startTime, endTime, travelStyle, budgetLevel, destinations } = params;

  if (!startDate || !endDate) {
    toast.error('Please select both start and end dates');
    throw new Error('Missing dates');
  }

  // 1. Session Cache Check
  const cacheKey = `indiaverse_itinerary_${JSON.stringify({
    state: state || 'any',
    destinations: (destinations || []).sort(),
    startDate,
    endDate,
    startTime: startTime || '09:00',
    endTime: endTime || '20:00',
    travelStyle: travelStyle || 'Balanced',
    budgetLevel: budgetLevel || 'Moderate',
  })}`;

  try {
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      const cachedData = JSON.parse(cached);
      if (cachedData && cachedData.selectedState) {
        console.log('[ITINERARY] Returning cached itinerary instantly!');
        return cachedData;
      }
    }
  } catch (e) {
    console.warn('[ITINERARY CACHE READ ERROR]', e);
  }

  // 2. AbortController for 30s Timeout
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  try {
    const response = await fetch(`${API_URL}/api/itinerary`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state, startDate, endDate, startTime, endTime, travelStyle, budgetLevel, destinations }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    const data = await response.json();

    if (!response.ok || data.success === false) {
      const errMsg = data?.error || `Backend error ${response.status}`;
      throw new Error(errMsg);
    }

    if (!data.itinerary) {
      throw new Error('Backend returned empty itinerary');
    }

    // Save successful result in cache
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify(data.itinerary));
    } catch (e) {
      console.warn('[ITINERARY CACHE WRITE ERROR]', e);
    }

    return data.itinerary;

  } catch (error) {
    clearTimeout(timeoutId);
    console.error('[ITINERARY Error]', error.name, error.message);

    let displayError = error.message;
    if (error.name === 'AbortError') {
      displayError = 'Gemini is taking longer than expected. Please try again.';
    } else if (error.message?.includes('Failed to fetch')) {
      displayError = 'Backend server unreachable. Please check backend connection.';
    }

    toast.error(displayError);
    throw new Error(displayError);
  }
}

/**
 * Asynchronously enriches a locally generated base itinerary with AI content suggestions.
 * Non-blocking & safe: returns original baseItinerary if AI service is offline or errors.
 */
export async function enrichItineraryWithAI(baseItinerary, params) {
  if (!baseItinerary || !baseItinerary.days) return baseItinerary;

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    const response = await fetch(`${API_URL}/api/itinerary-enrich`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        state: params.state,
        destinations: params.destinations,
        travelStyle: params.travelStyle,
        budgetLevel: params.budgetLevel,
        baseItinerary,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    const data = await response.json();

    if (!response.ok || !data.success || !data.enrichment) {
      console.warn('[AI ENRICHMENT] Service returned no enrichment; retaining base itinerary.');
      return baseItinerary;
    }

    const { enrichment } = data;

    // Merge enrichment into baseItinerary clone
    const enrichedDays = baseItinerary.days.map((day, dIdx) => {
      const enrichedDay = enrichment.days?.[dIdx];
      if (!enrichedDay) return day;

      const mergedActivities = day.activities.map((act, aIdx) => {
        const enrichedAct = enrichedDay.activities?.[aIdx];
        if (!enrichedAct) return act;

        return {
          ...act,
          place: enrichedAct.place || act.place,
          title: enrichedAct.title || act.title,
          shortDescription: enrichedAct.shortDescription || act.shortDescription,
          foodToTry: enrichedAct.foodToTry || act.foodToTry,
          culturalHighlight: enrichedAct.culturalHighlight || act.culturalHighlight,
        };
      });

      return {
        ...day,
        theme: enrichedDay.theme || day.theme,
        activities: mergedActivities,
      };
    });

    console.log('✨ [AI ENRICHMENT SUCCESS] Itinerary enriched smoothly!');

    return {
      ...baseItinerary,
      recommendationReason: enrichment.recommendationReason || baseItinerary.recommendationReason,
      tripSummary: enrichment.tripSummary || baseItinerary.tripSummary,
      days: enrichedDays,
      isEnriched: true,
    };

  } catch (error) {
    console.warn('[AI ENRICHMENT NON-BLOCKING FALLBACK]', error.message);
    return baseItinerary;
  }
}



export async function generateStoryFallback(prompt, language) {
  try {
    const fallbackPrompt = `You are an expert Indian cultural storyteller and historian. Create an immersive, factually grounded, and engaging story about ${prompt.title || prompt.place}. 
Use the supplied information: "${prompt.description}" as the factual foundation. 
CRITICAL INSTRUCTIONS:
- Do not invent specific historical facts or hallucinate events. 
- Clearly separate mythology from verified history. 
- Maintain rich region-specific context and include timelines where applicable.
- Make the narration flow beautifully for a tourist discovering the place.
- The story must be written fluently in the following language: ${language || 'English'}.
- Keep it concise, around 2-3 paragraphs. 
- Do not mention you are an AI or include any markdown formatting, headers, or intros. Return ONLY the pure story text.`;

    const result = await model.generateContent(fallbackPrompt);
    return result.response.text().trim();
  } catch (error) {
    console.error("Gemini Fallback Error:", error);
    throw error;
  }
}

export async function callAIGuide(message, context, history = []) {
  try {
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    const response = await fetch(`${API_URL}/api/ai-guide`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, context, conversationHistory: history }),
    });

    const data = await response.json();

    if (!response.ok || data.success === false) {
      const errMsg = data?.error || `HTTP ${response.status}`;
      console.error('[AI GUIDE] Backend error:', errMsg);
      throw new Error(errMsg);
    }

    if (!data.response) {
      throw new Error('Backend returned empty response');
    }

    return data.response;
  } catch (error) {
    console.error('[AI GUIDE ERROR]', error.message);
    throw error;
  }
}


/**
 * Generate customized itinerary for a specific destination (Hidden Gem)
 */
export async function generateDestinationVisitItinerary(destinationTitle, stateName, daysCount = 2, weatherCondition = "Clear") {
  try {
    const prompt = `
You are an expert Indian travel planner. Generate a high-quality ${daysCount}-day itinerary for visiting "${destinationTitle}" in ${stateName}, India.
Weather context: Current weather is "${weatherCondition}". Please provide weather-aware tips (e.g. recommend indoor activities if rain/heavy weather, outdoor priorities if clear).

STRICT JSON OUTPUT FORMAT (Return JSON ONLY, no markdown, no code blocks):
{
  "destination": "${destinationTitle}",
  "days": [
    {
      "dayNumber": 1,
      "theme": "Arrival & Initial Exploration",
      "weatherTip": "Recommended tip based on ${weatherCondition} weather",
      "schedule": [
        { "time": "09:00 AM", "title": "Arrival & Check-in", "description": "Reach ${destinationTitle} area and settle in", "cost": "₹0 - ₹500" },
        { "time": "11:00 AM", "title": "Main Site Exploration", "description": "Explore the primary attractions around ${destinationTitle}", "cost": "₹100 - ₹300" },
        { "time": "01:30 PM", "title": "Local Cuisine Lunch", "description": "Savor authentic regional culinary specialties", "cost": "₹250 - ₹500" },
        { "time": "04:00 PM", "title": "Scenic Viewpoint & Sunset", "description": "Enjoy evening views and local culture", "cost": "₹0 - ₹100" }
      ]
    }
  ]
}
`;

    const result = await model.generateContent(prompt);
    let text = result.response.text().trim();
    if (text.startsWith("```")) {
      text = text.replace(/^```json\s*/i, "").replace(/^```\s*/, "").replace(/```$/, "").trim();
    }
    return JSON.parse(text);

  } catch (error) {
    console.warn("[DESTINATION ITINERARY FALLBACK]", error.message);
    // Intelligent Offline Fallback Generator if API hits quota or network issue
    const days = [];
    for (let i = 1; i <= daysCount; i++) {
      days.push({
        dayNumber: i,
        theme: i === 1 ? `Discovering ${destinationTitle}` : i === 2 ? `Local Heritage & Nature` : `Extended Exploration`,
        weatherTip: weatherCondition.toLowerCase().includes("rain") 
          ? "Rain expected: Carry an umbrella and prioritize covered viewpoints." 
          : "Pleasant weather: Excellent for morning walking tours and photography.",
        schedule: [
          { time: "08:30 AM", title: "Morning Refreshment", description: `Start the day with local breakfast near ${destinationTitle}`, cost: "₹150 - ₹300" },
          { time: "10:00 AM", title: i === 1 ? `Explore ${destinationTitle}` : `Visit Surrounding Attractions`, description: `Guided exploration of key historical and natural spots`, cost: "₹100 - ₹250" },
          { time: "01:00 PM", title: "Traditional Lunch", description: `Try authentic ${stateName} thali and local delicacies`, cost: "₹300 - ₹600" },
          { time: "03:30 PM", title: "Cultural & Craft Walk", description: `Interact with local artisans and visit nearby viewpoints`, cost: "₹0 - ₹200" },
          { time: "06:00 PM", title: "Evening Sunset & Relaxation", description: "Watch the sunset and unwind", cost: "Free" }
        ]
      });
    }
    return {
      destination: destinationTitle,
      days
    };
  }
}

