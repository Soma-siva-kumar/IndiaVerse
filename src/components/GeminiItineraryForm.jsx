import React, { useState, useEffect } from "react";
import { indianStates } from "../data/statesData";
import { getPlacesForState } from "../data/statePlaces";
import { generateItinerary, enrichItineraryWithAI } from "../services/geminiService";
import { createDeterministicItinerary } from "../utils/deterministicItinerary";
import { Sparkles, RefreshCw, MapPin, CheckCircle2, Circle } from "lucide-react";
import toast from "react-hot-toast";

const GeminiItineraryForm = ({ onItineraryGenerated }) => {
  const [form, setForm] = useState({
    state: "any",
    startDate: "",
    endDate: "",
    startTime: "09:00",
    endTime: "20:00",
    travelStyle: "Balanced",
    budgetLevel: "Moderate",
  });

  const [selectedPlaces, setSelectedPlaces] = useState([]);
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);

  const loadingMessages = [
    "✨ Creating your personalized India trip...",
    "Finding the best places...",
    "Planning your daily activities...",
    "Checking travel flow...",
    "Creating your itinerary...",
    "Adding destination recommendations...",
  ];

  // Update available places whenever state changes
  useEffect(() => {
    const places = getPlacesForState(form.state);
    setAvailablePlaces(places);
    setSelectedPlaces([]); // Clear selections when state changes
  }, [form.state]);

  // Rotate loading messages
  useEffect(() => {
    let interval;
    if (loading) {
      interval = setInterval(() => {
        setLoadingMsgIdx((prev) => (prev + 1) % loadingMessages.length);
      }, 2000);
    } else {
      setLoadingMsgIdx(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const togglePlace = (place) => {
    setSelectedPlaces((prev) => {
      const exists = prev.find((p) => p.id === place.id);
      if (exists) return prev.filter((p) => p.id !== place.id);
      return [...prev, place];
    });
  };

  const isPlaceSelected = (placeId) =>
    selectedPlaces.some((p) => p.id === placeId);

  const selectAllPlaces = () => setSelectedPlaces([...availablePlaces]);
  const clearAllPlaces = () => setSelectedPlaces([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return; // Prevent duplicate requests

    if (!form.startDate || !form.endDate) {
      toast.error("Please select both start and end dates");
      return;
    }
    if (new Date(form.startDate) > new Date(form.endDate)) {
      toast.error("End date must be after start date");
      return;
    }
    if (form.startTime >= form.endTime) {
      toast.error("End time must be after start time");
      return;
    }
    if (form.state !== "any" && availablePlaces.length > 0 && selectedPlaces.length === 0) {
      toast.error("Please select at least one place to visit");
      return;
    }

    const payload = {
      ...form,
      destinations: selectedPlaces.map((p) => p.name),
    };

    try {
      setLoading(true);

      // 1. INSTANT DETERMINISTIC GENERATION (0ms delay!)
      const baseItinerary = createDeterministicItinerary(payload);
      onItineraryGenerated(baseItinerary, payload);
      toast.success("✨ Itinerary generated!");

      // 2. NON-BLOCKING ASYNCHRONOUS AI ENRICHMENT
      enrichItineraryWithAI(baseItinerary, payload)
        .then((enriched) => {
          if (enriched && enriched.isEnriched) {
            onItineraryGenerated(enriched, payload);
            toast.success("✨ Enhanced with AI suggestions!");
          }
        })
        .catch((err) => {
          console.warn("[AI ENRICHMENT ASYNC NOTICE]", err);
        });

    } catch (err) {
      console.error("[ITINERARY] Form submission error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* ── State Selection ── */}
        <div>
          <label className="block text-sm font-bold text-amber-900 mb-2">
            Where do you want to visit?
          </label>
          <select
            name="state"
            value={form.state}
            onChange={handleChange}
            className="w-full px-4 py-3.5 rounded-xl bg-white border-2 border-amber-200 text-amber-900 font-medium focus:border-amber-500 focus:outline-none transition shadow-xs"
          >
            {indianStates.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          <p className="text-xs text-amber-700 mt-1.5 flex items-center space-x-1">
            <Sparkles size={12} className="text-amber-500" />
            <span>Choose a state or let AI recommend one based on your travel dates &amp; season</span>
          </p>
        </div>

        {/* ── Places to Visit (shown only when a specific state is selected) ── */}
        {form.state !== "any" && availablePlaces.length > 0 && (
          <div className="border-t border-amber-100 pt-5">
            {/* Section header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <MapPin size={16} className="text-orange-500" />
                <label className="text-sm font-bold text-amber-900">
                  Places to Visit
                  <span className="ml-2 text-xs font-normal text-amber-600">
                    — {form.state}
                  </span>
                </label>
              </div>
              <div className="flex items-center space-x-3 text-xs font-semibold">
                {selectedPlaces.length > 0 && (
                  <span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">
                    {selectedPlaces.length} selected
                  </span>
                )}
                <button
                  type="button"
                  onClick={selectAllPlaces}
                  className="text-amber-600 hover:text-amber-800 transition underline underline-offset-2"
                >
                  Select All
                </button>
                {selectedPlaces.length > 0 && (
                  <button
                    type="button"
                    onClick={clearAllPlaces}
                    className="text-gray-500 hover:text-red-500 transition underline underline-offset-2"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <p className="text-xs text-amber-600 mb-3">
              Select one or more destinations to build your focused itinerary.
            </p>

            {/* Places grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-2.5">
              {availablePlaces.map((place) => {
                const selected = isPlaceSelected(place.id);
                return (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() => togglePlace(place)}
                    className={`
                      group text-left rounded-xl border-2 px-3 py-2.5 transition-all duration-200 relative
                      ${selected
                        ? "border-orange-400 bg-gradient-to-br from-orange-50 to-amber-50 shadow-md shadow-orange-100"
                        : "border-amber-100 bg-white hover:border-amber-300 hover:bg-amber-50/60"
                      }
                    `}
                  >
                    {/* Selection indicator */}
                    <div className="absolute top-2.5 right-2.5">
                      {selected
                        ? <CheckCircle2 size={16} className="text-orange-500" />
                        : <Circle size={16} className="text-amber-200 group-hover:text-amber-300 transition" />
                      }
                    </div>

                    <div className="flex items-start space-x-2 pr-6">
                      <span className="text-xl leading-none mt-0.5 flex-shrink-0">{place.icon}</span>
                      <div className="min-w-0">
                        <p className={`text-sm font-bold leading-tight truncate ${selected ? "text-orange-700" : "text-amber-900"}`}>
                          {place.name}
                        </p>
                        <p className="text-xs text-amber-600 mt-0.5 leading-snug line-clamp-2">
                          {place.description}
                        </p>
                        {/* Tags */}
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${selected ? "bg-orange-100 text-orange-600" : "bg-amber-100 text-amber-600"}`}>
                            {place.category}
                          </span>
                          {place.tags.slice(0, 2).map((tag) => (
                            <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-500">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* No selection warning */}
            {selectedPlaces.length === 0 && (
              <p className="mt-2 text-xs text-orange-500 flex items-center space-x-1">
                <Sparkles size={11} />
                <span>Select at least one place to generate a focused itinerary.</span>
              </p>
            )}
          </div>
        )}

        {/* ── Dates ── */}
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${form.state !== "any" && availablePlaces.length > 0 ? "border-t border-amber-100 pt-5" : ""}`}>
          <div>
            <label className="block text-sm font-bold text-amber-900 mb-2">
              📅 Trip start date
            </label>
            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-white border-2 border-amber-200 text-amber-900 focus:border-amber-500 focus:outline-none transition shadow-xs"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-amber-900 mb-2">
              📅 Trip end date
            </label>
            <input
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-white border-2 border-amber-200 text-amber-900 focus:border-amber-500 focus:outline-none transition shadow-xs"
            />
          </div>
        </div>

        {/* ── Times ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-amber-900 mb-2">
              🕐 Daily start time
            </label>
            <input
              type="time"
              name="startTime"
              value={form.startTime}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white border-2 border-amber-200 text-amber-900 focus:border-amber-500 focus:outline-none transition shadow-xs"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-amber-900 mb-2">
              🕖 Daily end time
            </label>
            <input
              type="time"
              name="endTime"
              value={form.endTime}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white border-2 border-amber-200 text-amber-900 focus:border-amber-500 focus:outline-none transition shadow-xs"
            />
          </div>
        </div>

        {/* ── Preferences ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-amber-100">
          <div>
            <label className="block text-xs font-bold text-amber-900 mb-1.5 uppercase tracking-wider">
              Travel Style (Optional)
            </label>
            <select
              name="travelStyle"
              value={form.travelStyle}
              onChange={handleChange}
              className="w-full px-3 py-2.5 rounded-xl bg-amber-50/50 border border-amber-200 text-xs font-semibold text-amber-900 focus:outline-none"
            >
              <option value="Balanced">Balanced / Cultural Exploration</option>
              <option value="Relaxed">Relaxed &amp; Leisure</option>
              <option value="Adventure">Adventure &amp; Trekking</option>
              <option value="Family">Family &amp; Kids Friendly</option>
              <option value="Nature">Nature &amp; Wildlife</option>
              <option value="Spiritual">Spiritual &amp; Temples</option>
              <option value="Photography">Photography &amp; Scenic Viewpoints</option>
              <option value="Food">Food &amp; Culinary Heritage</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-amber-900 mb-1.5 uppercase tracking-wider">
              Budget Level (Optional)
            </label>
            <select
              name="budgetLevel"
              value={form.budgetLevel}
              onChange={handleChange}
              className="w-full px-3 py-2.5 rounded-xl bg-amber-50/50 border border-amber-200 text-xs font-semibold text-amber-900 focus:outline-none"
            >
              <option value="Moderate">Moderate / Value for Money</option>
              <option value="Budget">Budget / Backpacking</option>
              <option value="Premium">Premium / Luxury Comfort</option>
            </select>
          </div>
        </div>

        {/* ── Selected places summary ── */}
        {selectedPlaces.length > 0 && (
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-xl px-4 py-3">
            <p className="text-xs font-bold text-orange-700 mb-1.5 uppercase tracking-wide">
              ✈️ Your Selected Destinations
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedPlaces.map((p) => (
                <span
                  key={p.id}
                  className="inline-flex items-center space-x-1 bg-white border border-orange-200 text-orange-700 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm"
                >
                  <span>{p.icon}</span>
                  <span>{p.name}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ── Submit ── */}
        <div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 hover:from-amber-700 hover:via-orange-700 hover:to-red-700 disabled:opacity-80 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition duration-300 transform hover:scale-[1.02] shadow-xl flex items-center justify-center space-x-2 text-base"
          >
            {loading ? (
              <div className="flex items-center space-x-2">
                <RefreshCw className="animate-spin" size={20} />
                <span>{loadingMessages[loadingMsgIdx]}</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Sparkles size={20} />
                <span>Generate AI Itinerary</span>
              </div>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default GeminiItineraryForm;
