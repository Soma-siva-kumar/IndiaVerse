/**
 * deterministicItinerary.js
 * Builds a 100% deterministic, instant travel itinerary from user inputs.
 * Calculates exact dates, days, time slots, locations, travel style, and budget locally in 0ms.
 */

import { getPlacesForState } from "../data/statePlaces";

export function createDeterministicItinerary(params) {
  const {
    state,
    destinations = [],
    startDate,
    endDate,
    startTime = "09:00",
    endTime = "20:00",
    travelStyle = "Balanced",
    budgetLevel = "Moderate",
  } = params;

  const actualState = (!state || state === "any") ? "Kerala" : state;

  // 1. Calculate number of days & dates locally
  const start = new Date(startDate);
  const end = new Date(endDate);
  const dayCount = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1);

  const dates = [];
  for (let i = 0; i < dayCount; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    dates.push(d.toISOString().split("T")[0]);
  }

  // 2. Resolve target places/locations for the state
  let availableStatePlaces = getPlacesForState(actualState);
  let targetPlaces = destinations.length > 0
    ? destinations
    : (availableStatePlaces.length > 0 ? availableStatePlaces.slice(0, 4).map(p => p.name) : [actualState]);

  // 3. Map budget multipliers & cost estimates
  const budgetMultiplier = budgetLevel === "Budget" ? 0.5 : budgetLevel === "Premium" ? 2.5 : 1.0;

  // 4. Generate day-by-day structure
  const days = dates.map((dateStr, dayIdx) => {
    const dayNumber = dayIdx + 1;

    // Distribute places across days
    const placeForDay = targetPlaces[dayIdx % targetPlaces.length];
    
    // Find rich details if available
    const matchedPlaceData = availableStatePlaces.find(
      p => p.name.toLowerCase() === placeForDay.toLowerCase()
    );

    const locationName = placeForDay;
    const dayTheme = matchedPlaceData
      ? `${matchedPlaceData.category} & Highlights of ${locationName}`
      : `Exploring ${locationName}`;

    // Parse start and end hours for activity scheduling
    const [startH] = startTime.split(":").map(Number);
    const [endH] = endTime.split(":").map(Number);
    const totalAvailableHours = Math.max(4, endH - startH);

    // Build activities tailored to travelStyle & budget
    const activities = generateDailyActivities({
      locationName,
      matchedPlaceData,
      dayNumber,
      startH,
      endH,
      totalAvailableHours,
      travelStyle,
      budgetMultiplier,
    });

    const dayTotal = activities.reduce((sum, a) => sum + (a.estimatedCostINR || 0), 0);

    return {
      dayNumber,
      date: dateStr,
      theme: dayTheme,
      location: locationName,
      activities,
      dayTotal,
    };
  });

  // 5. Total cost breakdown calculation
  const totalActivityTicketsCostINR = days.reduce((sum, d) => sum + d.dayTotal, 0);
  const totalTransportCostINR = Math.round(300 * dayCount * budgetMultiplier);
  const totalFoodCostINR = Math.round(500 * dayCount * budgetMultiplier);
  const totalEstimatedCostINR = totalActivityTicketsCostINR + totalTransportCostINR + totalFoodCostINR;

  const costBreakdown = {
    totalTransportCostINR,
    totalFoodCostINR,
    totalActivityTicketsCostINR,
    totalEstimatedCostINR,
    costPerDayAverage: Math.round(totalEstimatedCostINR / dayCount),
  };

  // 6. Style & Season Tips
  const travelTips = [
    `Start early at ${startTime} to enjoy comfortable weather and avoid crowds.`,
    `Respect local cultural customs and dress appropriately at religious sites in ${actualState}.`,
    `Keep local currency (INR) handy for small entry fees and local snacks in ${targetPlaces.join(", ")}.`,
    `Use public transit or auto-rickshaws for short distances around ${targetPlaces[0]}.`,
  ];

  const packingRecommendations = [
    "Comfortable walking shoes & light cotton clothing",
    "Reusable water bottle & sun protection (hat, sunscreen)",
    "Power bank and camera/smartphone for photos",
    "Light jacket or umbrella depending on local weather",
  ];

  return {
    selectedState: actualState,
    recommendationReason: `Customized ${dayCount}-day ${travelStyle.toLowerCase()} itinerary for ${targetPlaces.join(" & ")}, ${actualState}.`,
    recommendedCities: targetPlaces,
    tripSummary: `A comprehensive ${dayCount}-day journey exploring ${targetPlaces.join(", ")} in ${actualState}. Tailored for a ${travelStyle.toLowerCase()} experience on a ${budgetLevel.toLowerCase()} budget.`,
    totalPlacesCount: targetPlaces.length,
    days,
    costBreakdown,
    generalSafetyRecommendations: [
      "Keep digital copies of ID and travel documents stored securely.",
      "Stay hydrated and prefer bottled or filtered water.",
    ],
    bestTimeToVisit: "October to March (Pleasant climate across most of India)",
    travelTips,
    packingRecommendations,
    isEnriched: false, // Flag to track if AI enrichment has been merged
  };
}

/**
 * Helper to generate realistic daily activities based on style and time bounds
 */
function generateDailyActivities({
  locationName,
  matchedPlaceData,
  dayNumber,
  startH,
  endH,
  totalAvailableHours,
  travelStyle,
  budgetMultiplier,
}) {
  const activities = [];

  // Slot 1: Morning (Start time -> +2.5h)
  const mStart = formatHour(startH);
  const mEnd = formatHour(startH + 2.5);
  const mCost = Math.round(150 * budgetMultiplier);

  const morningActivity = getMorningTemplate(locationName, travelStyle, matchedPlaceData);
  activities.push({
    startTime: mStart,
    endTime: mEnd,
    timeSlot: "Morning 🌅",
    place: morningActivity.place,
    title: morningActivity.title,
    shortDescription: morningActivity.desc,
    location: locationName,
    recommendedTransport: "Auto / Taxi",
    travelTime: "20 min travel",
    estimatedCostINR: mCost,
    duration: "2.5 hours",
    foodToTry: morningActivity.food,
    culturalHighlight: morningActivity.culture,
  });

  // Slot 2: Afternoon Lunch & Exploration (+3h -> +5.5h)
  if (startH + 3.5 < endH) {
    const aStart = formatHour(startH + 3);
    const aEnd = formatHour(startH + 5.5);
    const aCost = Math.round(250 * budgetMultiplier);

    const afternoonActivity = getAfternoonTemplate(locationName, travelStyle, dayNumber);
    activities.push({
      startTime: aStart,
      endTime: aEnd,
      timeSlot: "Afternoon 🍛",
      place: afternoonActivity.place,
      title: afternoonActivity.title,
      shortDescription: afternoonActivity.desc,
      location: locationName,
      recommendedTransport: "Local Transport",
      travelTime: "15 min travel",
      estimatedCostINR: aCost,
      duration: "2.5 hours",
      foodToTry: afternoonActivity.food,
      culturalHighlight: afternoonActivity.culture,
    });
  }

  // Slot 3: Evening Sunset & Experience (+6h -> +8.5h)
  if (startH + 6 < endH) {
    const eStart = formatHour(startH + 6);
    const eEnd = formatHour(Math.min(endH, startH + 8.5));
    const eCost = Math.round(100 * budgetMultiplier);

    const eveningActivity = getEveningTemplate(locationName, travelStyle);
    activities.push({
      startTime: eStart,
      endTime: eEnd,
      timeSlot: "Evening 🌆",
      place: eveningActivity.place,
      title: eveningActivity.title,
      shortDescription: eveningActivity.desc,
      location: locationName,
      recommendedTransport: "Walking / Rickshaw",
      travelTime: "10 min walk",
      estimatedCostINR: eCost,
      duration: "2 hours",
      foodToTry: eveningActivity.food,
      culturalHighlight: eveningActivity.culture,
    });
  }

  return activities;
}

function formatHour(h) {
  const hourNum = Math.floor(h) % 24;
  const mins = Math.round((h % 1) * 60);
  const formattedH = String(hourNum).padStart(2, "0");
  const formattedM = String(mins).padStart(2, "0");
  return `${formattedH}:${formattedM}`;
}

function getMorningTemplate(place, style, placeData) {
  const mainSpot = placeData ? placeData.name : place;
  if (style === "Spiritual") {
    return {
      place: `${mainSpot} Temple`,
      title: `Morning Prayer & Architecture at ${mainSpot}`,
      desc: `Visit the sacred temple precinct of ${mainSpot} for peaceful morning prayers and historic stone architecture.`,
      food: "Fresh Coconut Water & Traditional Prasadam",
      culture: "Sacred temple rituals and classical Dravidian architecture.",
    };
  }
  if (style === "Adventure") {
    return {
      place: `${mainSpot} Trekking Trail`,
      title: `Sunrise Trek & Scenic Viewpoint at ${mainSpot}`,
      desc: `Embark on a refreshing morning trek around ${mainSpot} for breathtaking hilltop panormas.`,
      food: "Local Herbal Tea & Energy Snacks",
      culture: "Flora and geological formations of the regional hills.",
    };
  }
  if (style === "Nature") {
    return {
      place: `${mainSpot} Nature Reserve`,
      title: `Nature Walk & Bird Watching at ${mainSpot}`,
      desc: `Explore pristine green trails, natural water streams, and rich biodiversity around ${mainSpot}.`,
      food: "Fresh Regional Fruits & Fresh Juice",
      culture: "Eco-conservation efforts and indigenous plant species.",
    };
  }
  return {
    place: mainSpot,
    title: `Exploring ${mainSpot} Highlights`,
    desc: `Discover the iconic landmarks, heritage structures, and vibrant local atmosphere of ${mainSpot}.`,
    food: "Traditional Regional Breakfast & Filter Coffee",
    culture: "Historic heritage, local artisan traditions & street life.",
  };
}

function getAfternoonTemplate(place, style, dayNum) {
  if (style === "Food") {
    return {
      place: `${place} Culinary Bazaar`,
      title: `Authentic Regional Thali & Spice Walk`,
      desc: `Savor an authentic multi-course thali featuring local spices, seasonal curries, and regional sweets.`,
      food: "Special Regional Thali & Homemade Sweets",
      culture: "Traditional cooking techniques and indigenous spices.",
    };
  }
  if (style === "Relaxed") {
    return {
      place: `${place} Promenade`,
      title: `Leisurely Afternoon Stroll & Café Lounge`,
      desc: `Unwind at a tranquil garden café or waterfront promenade with pleasant views and peaceful ambiance.`,
      food: "Artisanal Snacks & Cold Refreshments",
      culture: "Local music, handicraft shops, and café culture.",
    };
  }
  return {
    place: `${place} Heritage Museum & Complex`,
    title: `Cultural Heritage & Artisan Discoveries`,
    desc: `Immerse in regional art galleries, handicraft markets, and historic exhibits showcasing local craft heritage.`,
    food: "Local Street Specialties & Spiced Tea",
    culture: "Traditional handicrafts, handlooms, and historical artifacts.",
  };
}

function getEveningTemplate(place, style) {
  return {
    place: `${place} Sunset Viewpoint`,
    title: `Golden Hour Sunset & Evening Bazaar`,
    desc: `Watch the sunset over scenic vistas, followed by a stroll through the bustling evening local market.`,
    food: "Evening Street Food & Spiced Chai",
    culture: "Night lighting, folk performances, and lively night market.",
  };
}
