import React, { useState } from "react";
import {
  Compass,
  MapPin,
  Calendar,
  Clock,
  Navigation,
  Utensils,
  Sparkles,
  Shield,
  Download,
  RotateCcw,
  Heart,
  ExternalLink,
  ChevronRight,
  Sun,
  Info
} from "lucide-react";
import toast from "react-hot-toast";
import PlanYourVisitModal from "./PlanYourVisitModal";
import hiddenGemsData from "../data/hiddengems.json";
import heritageData from "../data/heritage.json";
import { saveItinerary } from "../services/itineraryService";

const GeminiItineraryDisplay = ({ itinerary, formData, onRegenerate, addBookmark, isBookmarked }) => {
  const [selectedVisitPlace, setSelectedVisitPlace] = useState(null);

  if (!itinerary) return null;

  const {
    selectedState,
    recommendationReason,
    recommendedCities,
    tripSummary,
    totalPlacesCount,
    days,
    costBreakdown,
    generalSafetyRecommendations,
    bestTimeToVisit,
    travelTips,
    packingRecommendations,
  } = itinerary;

  // Helper to open Plan Your Visit experience for any recommended attraction
  const handleVisitPlace = (placeName, stateName) => {
    if (!placeName) return;

    // 1. Search Hidden Gems database
    const matchedGem = hiddenGemsData.find(
      (g) => g.title.toLowerCase().includes(placeName.toLowerCase()) || placeName.toLowerCase().includes(g.title.toLowerCase())
    );

    if (matchedGem) {
      setSelectedVisitPlace(matchedGem);
      return;
    }

    // 2. Search Heritage database
    const matchedHeritage = heritageData.find(
      (h) => h.title.toLowerCase().includes(placeName.toLowerCase()) || placeName.toLowerCase().includes(h.title.toLowerCase())
    );

    if (matchedHeritage) {
      setSelectedVisitPlace({
        id: matchedHeritage.id,
        title: matchedHeritage.title,
        state: matchedHeritage.state || stateName || selectedState,
        description: matchedHeritage.description,
        rating: matchedHeritage.rating || 4.8,
        category: "heritage"
      });
      return;
    }

    // 3. Fallback: Create structured destination object for PlanYourVisitModal
    setSelectedVisitPlace({
      id: `ai-${Date.now()}`,
      title: placeName,
      state: stateName || selectedState || "India",
      description: `Explore ${placeName}, one of the premier cultural and sightseeing attractions in ${stateName || selectedState}.`,
      rating: 4.8,
      category: "attraction"
    });
  };

  const handleOpenRoute = (placeName, location) => {
    const query = encodeURIComponent(`${placeName}, ${location || selectedState}, India`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, "_blank", "noopener,noreferrer");
  };

  const handleDownload = () => {
    const content = JSON.stringify(itinerary, null, 2);
    const blob = new Blob([content], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `IndiaVerse-Itinerary-${selectedState}-${formData.startDate || 'trip'}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("📥 Itinerary downloaded as JSON!");
  };

  const handleSaveItinerary = () => {
    saveItinerary({
      ...formData,
      ...itinerary,
      destination: selectedState,
      state: selectedState,
      name: `${selectedState} Expedition`,
      source: "gemini",
    });
    window.dispatchEvent(new Event("indiaverse-storage-updated"));
    toast.success("Itinerary saved to your profile!");
  };

  return (
    <div className="space-y-8 mt-10">

      {/* TRIP SUMMARY HEADER */}
      <div className="relative overflow-hidden bg-gradient-to-r from-amber-800 via-orange-800 to-red-800 rounded-3xl p-6 md:p-8 text-white shadow-2xl border border-amber-200/20">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Compass size={180} />
        </div>

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider flex items-center space-x-1.5">
              <Sparkles size={14} className="text-amber-300 animate-pulse" />
              <span>AI Trip Summary</span>
            </span>

            <div className="flex items-center space-x-2">
              {onRegenerate && (
                <button
                  onClick={onRegenerate}
                  className="bg-white/20 hover:bg-white/30 text-white text-xs font-bold px-3 py-1.5 rounded-full transition-colors flex items-center space-x-1"
                >
                  <RotateCcw size={14} />
                  <span>Regenerate</span>
                </button>
              )}
              <button
                onClick={handleSaveItinerary}
                className="bg-amber-500/80 hover:bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full transition-colors flex items-center space-x-1"
              >
                <Heart size={14} />
                <span>Save</span>
              </button>
            </div>
          </div>

          <h2 className="text-3xl sm:text-5xl font-heritage font-bold text-white tracking-wide">
            {selectedState} Expedition
          </h2>

          {recommendationReason && (
            <p className="text-amber-100 text-sm md:text-base italic max-w-3xl">
              "{recommendationReason}"
            </p>
          )}

          {tripSummary && (
            <p className="text-white/90 text-sm md:text-base leading-relaxed max-w-4xl pt-1">
              {tripSummary}
            </p>
          )}

          <div className="flex flex-wrap gap-2.5 pt-4 text-xs font-semibold">
            {formData.startDate && (
              <span className="bg-black/30 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10 flex items-center space-x-1.5">
                <Calendar size={14} className="text-amber-300" />
                <span>{formData.startDate} to {formData.endDate}</span>
              </span>
            )}
            <span className="bg-black/30 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10 flex items-center space-x-1.5">
              <Clock size={14} className="text-amber-300" />
              <span>{formData.startTime} – {formData.endTime} daily</span>
            </span>
            {recommendedCities && recommendedCities.length > 0 && (
              <span className="bg-black/30 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10 flex items-center space-x-1.5">
                <MapPin size={14} className="text-amber-300" />
                <span>Cities: {recommendedCities.join(", ")}</span>
              </span>
            )}
            {costBreakdown?.totalEstimatedCostINR && (
              <span className="bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 px-3.5 py-2 rounded-xl flex items-center space-x-1.5">
                <span>Est. Total: ₹{costBreakdown.totalEstimatedCostINR.toLocaleString("en-IN")}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* DAY-BY-DAY ITINERARY CARDS */}
      <div className="space-y-6">
        <h3 className="text-2xl font-heritage font-bold text-gray-900 flex items-center space-x-2">
          <Calendar className="text-amber-600" size={24} />
          <span>Day-by-Day Travel Schedule</span>
        </h3>

        {days?.map((dayObj) => (
          <div 
            key={dayObj.dayNumber} 
            className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border-2 border-amber-200/80 hover:border-amber-400 transition-all space-y-6"
          >
            {/* Day Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-amber-100 pb-4 gap-3">
              <div className="flex items-center space-x-3">
                <span className="bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold text-sm px-4 py-2 rounded-2xl shadow-md">
                  DAY {dayObj.dayNumber}
                </span>
                <div>
                  <h4 className="text-xl font-heritage font-bold text-gray-900">
                    {dayObj.theme || `Exploration Day ${dayObj.dayNumber}`}
                  </h4>
                  {dayObj.date && <p className="text-xs text-gray-500 font-medium">{dayObj.date}</p>}
                </div>
              </div>

              {dayObj.dayTotal && (
                <div className="text-sm font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 self-start sm:self-auto">
                  Day Budget: ₹{dayObj.dayTotal.toLocaleString("en-IN")}
                </div>
              )}
            </div>

            {/* Activities List */}
            <div className="space-y-6">
              {dayObj.activities?.map((activity, actIdx) => {
                const targetPlace = activity.place || activity.title;

                return (
                  <div
                    key={actIdx}
                    className="relative bg-gradient-to-br from-amber-50/50 via-white to-orange-50/30 rounded-2xl p-5 md:p-6 border border-amber-200/70 hover:shadow-md transition-all space-y-4"
                  >
                    {/* Time Slot Badge & Meta */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100/80 pb-3">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold bg-amber-600 text-white px-2.5 py-1 rounded-lg">
                          {activity.startTime || "09:00"} - {activity.endTime || "11:00"}
                        </span>
                        {activity.timeSlot && (
                          <span className="text-xs font-semibold bg-amber-100 text-amber-900 px-2.5 py-1 rounded-lg">
                            {activity.timeSlot}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center space-x-2 text-xs font-semibold">
                        {activity.duration && (
                          <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md">
                            ⏱️ {activity.duration}
                          </span>
                        )}
                        {activity.travelTime && (
                          <span className="bg-blue-50 text-blue-800 px-2 py-1 rounded-md border border-blue-100">
                            🚗 {activity.travelTime}
                          </span>
                        )}
                        {activity.estimatedCostINR !== undefined && (
                          <span className="bg-emerald-50 text-emerald-800 px-2 py-1 rounded-md border border-emerald-100">
                            ₹{activity.estimatedCostINR.toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Attraction Title & Description */}
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h5 className="text-lg font-heritage font-bold text-gray-900">
                          {targetPlace}
                        </h5>
                        {activity.location && (
                          <span className="text-xs font-medium text-amber-800 bg-amber-100/60 px-2.5 py-1 rounded-full shrink-0">
                            📍 {activity.location}
                          </span>
                        )}
                      </div>
                      <p className="text-gray-700 text-sm mt-1.5 leading-relaxed">
                        {activity.shortDescription}
                      </p>
                    </div>

                    {/* Food / Cultural Extra Details */}
                    {(activity.foodToTry || activity.culturalHighlight) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                        {activity.foodToTry && (
                          <div className="bg-orange-50 text-orange-900 p-2.5 rounded-xl border border-orange-200 flex items-start space-x-2">
                            <Utensils size={14} className="text-orange-600 mt-0.5 shrink-0" />
                            <div>
                              <span className="font-bold">Food to Try: </span>
                              <span>{activity.foodToTry}</span>
                            </div>
                          </div>
                        )}
                        {activity.culturalHighlight && (
                          <div className="bg-purple-50 text-purple-900 p-2.5 rounded-xl border border-purple-200 flex items-start space-x-2">
                            <Sparkles size={14} className="text-purple-600 mt-0.5 shrink-0" />
                            <div>
                              <span className="font-bold">Cultural Experience: </span>
                              <span>{activity.culturalHighlight}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Transport & Safety */}
                    {activity.recommendedTransport && (
                      <div className="text-xs text-gray-600 flex items-center space-x-2">
                        <span className="font-semibold text-gray-800">Transport:</span>
                        <span>{activity.recommendedTransport}</span>
                      </div>
                    )}

                    {/* DESTINATION ACTION BUTTONS — VERY IMPORTANT VISIT BUTTON */}
                    <div className="pt-3 border-t border-amber-100/80 flex items-center justify-between gap-3">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleVisitPlace(targetPlace, activity.location || selectedState)}
                          className="bg-gradient-to-r from-amber-600 to-orange-600 hover:brightness-110 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-md transition-all flex items-center space-x-1.5"
                        >
                          <Compass size={14} />
                          <span>Visit</span>
                        </button>

                        <button
                          onClick={() => handleOpenRoute(targetPlace, activity.location || selectedState)}
                          className="bg-white hover:bg-gray-50 border border-gray-300 text-gray-800 text-xs font-semibold px-3 py-2 rounded-xl transition-colors flex items-center space-x-1"
                        >
                          <Navigation size={14} className="text-amber-600" />
                          <span>Route</span>
                          <ExternalLink size={12} className="text-gray-400" />
                        </button>
                      </div>

                      <span className="text-[11px] text-gray-500 font-medium hidden sm:inline">
                        Explore full weather, directions & booking for {targetPlace}
                      </span>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* COST BREAKDOWN SECTION */}
      {costBreakdown && (
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-emerald-200 shadow-xl space-y-4">
          <h3 className="text-xl font-heritage font-bold text-emerald-900 flex items-center space-x-2">
            <span>💰 Estimated Cost Breakdown</span>
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
              <div className="text-xs text-emerald-800 font-semibold">Transport</div>
              <div className="text-2xl font-bold text-emerald-900 mt-1">
                ₹{costBreakdown.totalTransportCostINR?.toLocaleString("en-IN") || "0"}
              </div>
            </div>
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
              <div className="text-xs text-emerald-800 font-semibold">Food & Dining</div>
              <div className="text-2xl font-bold text-emerald-900 mt-1">
                ₹{costBreakdown.totalFoodCostINR?.toLocaleString("en-IN") || "0"}
              </div>
            </div>
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
              <div className="text-xs text-emerald-800 font-semibold">Activities & Tickets</div>
              <div className="text-2xl font-bold text-emerald-900 mt-1">
                ₹{costBreakdown.totalActivityTicketsCostINR?.toLocaleString("en-IN") || "0"}
              </div>
            </div>
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
              <div className="text-xs text-emerald-800 font-semibold">Daily Average</div>
              <div className="text-2xl font-bold text-emerald-900 mt-1">
                ₹{costBreakdown.costPerDayAverage?.toLocaleString("en-IN") || "0"}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TRAVEL TIPS & PACKING */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {travelTips?.length > 0 && (
          <div className="bg-white rounded-3xl p-6 shadow-md border border-amber-200 space-y-3">
            <h4 className="font-bold text-amber-900 text-lg flex items-center space-x-2">
              <Info className="text-amber-600" size={18} />
              <span>Local Travel Tips</span>
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              {travelTips.map((tip, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-amber-500 font-bold">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {packingRecommendations?.length > 0 && (
          <div className="bg-white rounded-3xl p-6 shadow-md border border-amber-200 space-y-3">
            <h4 className="font-bold text-amber-900 text-lg flex items-center space-x-2">
              <Sparkles className="text-amber-600" size={18} />
              <span>Packing Recommendations</span>
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              {packingRecommendations.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-amber-500 font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* BOTTOM ACTIONS BAR */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3 w-full sm:w-auto">
          {onRegenerate && (
            <button
              onClick={onRegenerate}
              className="flex-1 sm:flex-none bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold px-6 py-3 rounded-xl hover:brightness-110 transition-all flex items-center justify-center space-x-2 text-sm shadow-md"
            >
              <RotateCcw size={16} />
              <span>Regenerate Itinerary</span>
            </button>
          )}

          <button
            onClick={handleDownload}
            className="flex-1 sm:flex-none bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold px-6 py-3 rounded-xl transition-colors flex items-center justify-center space-x-2 text-sm"
          >
            <Download size={16} />
            <span>Download JSON</span>
          </button>
        </div>

        <p className="text-xs text-gray-500 text-center sm:text-right">
          Click <span className="font-bold text-amber-700">[ Visit ]</span> on any attraction above to view live weather, route maps & ticket booking!
        </p>
      </div>

      {/* PLAN YOUR VISIT OVERLAY MODAL */}
      {selectedVisitPlace && (
        <PlanYourVisitModal
          gem={selectedVisitPlace}
          onClose={() => setSelectedVisitPlace(null)}
          addBookmark={addBookmark}
          isBookmarked={isBookmarked}
        />
      )}
    </div>
  );
};

export default GeminiItineraryDisplay;
