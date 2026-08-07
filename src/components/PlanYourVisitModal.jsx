import React, { useState, useEffect } from "react";
import {
  X,
  MapPin,
  Calendar,
  Clock,
  Compass,
  Navigation,
  Sun,
  CloudRain,
  Train,
  Bus,
  Plane,
  Car,
  Hotel,
  ExternalLink,
  Heart,
  Plus,
  CheckCircle,
  RefreshCw,
  AlertCircle,
  Sparkles,
  Info,
  ShieldAlert
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getWeatherForLocation } from "../services/weatherService";
import { generateDestinationVisitItinerary } from "../services/geminiService";
import { toast } from "react-hot-toast";

const PlanYourVisitModal = ({ gem, onClose, addBookmark, isBookmarked, onPageChange }) => {
  const [activeTab, setActiveTab] = useState("overview"); // 'overview' | 'weather' | 'itinerary' | 'routes' | 'booking' | 'nearby'
  
  // Destination Weather State
  const [destWeather, setDestWeather] = useState({
    status: "loading", // 'loading' | 'success' | 'error'
    data: null
  });

  // Itinerary State
  const [tripDays, setTripDays] = useState(2);
  const [customDaysInput, setCustomDaysInput] = useState("");
  const [itineraryState, setItineraryState] = useState({
    status: "idle", // 'idle' | 'loading' | 'success' | 'error'
    data: null
  });

  // User location for routes calculation
  const [userCoords, setUserCoords] = useState(null);
  const [addedItems, setAddedItems] = useState([]);

  const gemTitle = gem?.title || gem?.name || "Destination";
  const gemState = gem?.state || gem?.location || "India";
  const gemDesc = gem?.description || gem?.cultural_significance || "An extraordinary place of cultural and natural beauty in India.";
  const gemCoords = gem?.coords || [20.5937, 78.9629];

  // Fetch Destination Weather on mount
  useEffect(() => {
    let isMounted = true;
    const fetchWeather = async () => {
      try {
        setDestWeather({ status: "loading", data: null });
        const wData = await getWeatherForLocation(gemCoords[0], gemCoords[1], gemTitle);
        if (isMounted) {
          setDestWeather({ status: "success", data: wData });
        }
      } catch (err) {
        if (isMounted) {
          setDestWeather({ status: "error", data: null });
        }
      }
    };
    fetchWeather();

    // Get user coords for distance / directions
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
        () => setUserCoords(null)
      );
    }

    return () => { isMounted = false; };
  }, [gemTitle, gemCoords]);

  // Generate AI Itinerary when duration or weather changes
  const fetchItinerary = async (days) => {
    setItineraryState({ status: "loading", data: null });
    try {
      const condition = destWeather.data?.condition || "Pleasant";
      const iti = await generateDestinationVisitItinerary(gemTitle, gemState, days, condition);
      setItineraryState({ status: "success", data: iti });
    } catch (err) {
      setItineraryState({ status: "error", data: null });
    }
  };

  useEffect(() => {
    fetchItinerary(tripDays);
  }, [gemTitle, gemState, tripDays, destWeather.data?.condition]);

  // Calculate approximate distance if user coords available
  const calculateApproxDistance = () => {
    if (!userCoords) return gem?.distance || "Variable (approx. 300-600 km depending on departure point)";
    const R = 6371; // km
    const dLat = (gemCoords[0] - userCoords.lat) * Math.PI / 180;
    const dLon = (gemCoords[1] - userCoords.lon) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(userCoords.lat * Math.PI / 180) * Math.cos(gemCoords[0] * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const d = Math.round(R * c);
    return `~${d} km from your current location`;
  };

  const handleOpenDirections = () => {
    const dest = `${gemCoords[0]},${gemCoords[1]}`;
    const origin = userCoords ? `${userCoords.lat},${userCoords.lon}` : "";
    const url = origin 
      ? `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${dest}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${gemTitle}, ${gemState}`)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleAddToTrip = () => {
    toast.success(`"${gemTitle}" added to your active trip plan!`);
  };

  const handleAddNearby = (item) => {
    if (!addedItems.includes(item)) {
      setAddedItems([...addedItems, item]);
      toast.success(`Added "${item}" to your itinerary activities!`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden border border-amber-100"
      >
        {/* Top Header Banner */}
        <div className="relative h-48 sm:h-64 bg-gradient-to-r from-amber-900 via-orange-900 to-amber-800 text-white flex flex-col justify-between p-6 flex-shrink-0">
          <div className="flex justify-between items-start z-10">
            <span className="bg-amber-500/80 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-amber-300/30 flex items-center space-x-1">
              <Compass size={14} className="animate-spin-slow" />
              <span>Plan Your Visit</span>
            </span>

            <div className="flex items-center space-x-2">
              <button 
                onClick={() => addBookmark?.(gem)}
                className="p-2.5 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 text-white transition-colors"
                title="Save Destination"
              >
                <Heart size={20} className={isBookmarked?.(gem?.id) ? "fill-red-500 text-red-500" : "text-white"} />
              </button>
              <button 
                onClick={onClose}
                className="p-2.5 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <div className="z-10 mt-auto">
            <div className="flex items-center space-x-2 text-amber-200 text-sm font-medium mb-1">
              <MapPin size={16} />
              <span>{gemState}</span>
              {gem?.category && <span className="capitalize">• {gem.category}</span>}
            </div>
            <h1 className="text-2xl sm:text-4xl font-heritage font-bold text-white tracking-wide">
              {gemTitle}
            </h1>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
        </div>

        {/* Navigation Tabs */}
        <div className="bg-amber-50/80 border-b border-amber-200/60 px-4 flex space-x-2 overflow-x-auto scrollbar-none flex-shrink-0">
          {[
            { id: "overview", label: "Overview & Best Time", icon: Info },
            { id: "weather", label: "Destination Weather", icon: Sun },
            { id: "itinerary", label: "AI Itinerary", icon: Calendar },
            { id: "routes", label: "Routes & Travel", icon: Navigation },
            { id: "booking", label: "Book Tickets", icon: Train },
            { id: "nearby", label: "Nearby Places", icon: MapPin }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 px-4 text-xs sm:text-sm font-semibold flex items-center space-x-2 border-b-2 whitespace-nowrap transition-all ${
                  isActive 
                    ? "border-amber-600 text-amber-900 bg-white shadow-xs rounded-t-xl" 
                    : "border-transparent text-gray-600 hover:text-amber-800 hover:bg-amber-100/50"
                }`}
              >
                <Icon size={16} className={isActive ? "text-amber-600" : "text-gray-400"} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50/50 space-y-6">

          {/* TAB 1: OVERVIEW & BEST TIME TO VISIT */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Overview Card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
                <h3 className="text-xl font-heritage font-bold text-gray-900 flex items-center space-x-2">
                  <Sparkles className="text-amber-500" size={20} />
                  <span>About {gemTitle}</span>
                </h3>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                  {gemDesc}
                </p>
                {gem?.cultural_significance && (
                  <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl text-sm text-amber-900">
                    <span className="font-bold">Cultural Significance: </span>
                    {gem.cultural_significance}
                  </div>
                )}
              </div>

              {/* Best Time to Visit Card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
                <h3 className="text-xl font-heritage font-bold text-gray-900 flex items-center space-x-2">
                  <Calendar className="text-amber-600" size={20} />
                  <span>Best Time to Visit</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-xl border border-amber-200">
                    <div className="font-bold text-amber-900 mb-1">Recommended Months</div>
                    <div className="text-gray-700">{gem?.best_time_visit || "October to March"}</div>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-4 rounded-xl border border-emerald-200">
                    <div className="font-bold text-emerald-900 mb-1">Peak Season</div>
                    <div className="text-gray-700">Winter (Nov - Feb) — Cool climate & vibrant local festivals.</div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-sky-50 p-4 rounded-xl border border-blue-200">
                    <div className="font-bold text-blue-900 mb-1">Off-Season</div>
                    <div className="text-gray-700">Monsoon / Peak Summer — Lower crowds, check local weather before travel.</div>
                  </div>
                </div>

                {gem?.local_tips && (
                  <div className="text-sm text-gray-600 bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <span className="font-semibold text-gray-800">💡 Traveler Tip: </span>
                    {gem.local_tips}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: DESTINATION WEATHER & FORECAST */}
          {activeTab === "weather" && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-white rounded-2xl p-6 shadow-md relative overflow-hidden">
                <div className="flex justify-between items-start relative z-10">
                  <div>
                    <span className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full uppercase tracking-wider">
                      Live Destination Weather
                    </span>
                    <h3 className="text-3xl font-bold font-heritage mt-2">{gemTitle}</h3>
                    <p className="text-white/80 text-sm">{gemState}</p>
                  </div>
                  {destWeather.data && (
                    <div className="text-6xl">{destWeather.data.icon}</div>
                  )}
                </div>

                {destWeather.status === "loading" && (
                  <div className="py-8 flex items-center justify-center space-x-2 text-white">
                    <RefreshCw className="animate-spin" size={24} />
                    <span>Fetching live weather for {gemTitle}...</span>
                  </div>
                )}

                {destWeather.status === "success" && destWeather.data && (
                  <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/20 text-center">
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl">
                      <div className="text-xs text-white/80">Temperature</div>
                      <div className="text-2xl font-bold">{destWeather.data.tempC}°C</div>
                      <div className="text-xs text-amber-200">{destWeather.data.condition}</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl">
                      <div className="text-xs text-white/80">Feels Like</div>
                      <div className="text-2xl font-bold">{destWeather.data.feelsLikeC}°C</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl">
                      <div className="text-xs text-white/80">Humidity</div>
                      <div className="text-2xl font-bold">{destWeather.data.humidity}%</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl">
                      <div className="text-xs text-white/80">Wind Speed</div>
                      <div className="text-2xl font-bold">{destWeather.data.windKmh} km/h</div>
                    </div>
                  </div>
                )}

                {destWeather.status === "error" && (
                  <div className="py-4 text-center text-amber-100 text-sm">
                    Weather information for {gemTitle} is temporarily unavailable.
                  </div>
                )}
              </div>

              {/* Forecast Section */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
                <h4 className="font-bold text-gray-900 text-lg flex items-center space-x-2">
                  <Sun className="text-amber-500" size={20} />
                  <span>Upcoming 3-Day Forecast</span>
                </h4>

                {destWeather.data?.forecast && destWeather.data.forecast.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {destWeather.data.forecast.map((f, idx) => (
                      <div key={idx} className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex items-center justify-between">
                        <div>
                          <div className="font-bold text-gray-900">{f.day}</div>
                          <div className="text-xs text-gray-500">{f.condition}</div>
                          <div className="text-xs text-blue-600 mt-1">Rain chance: {f.chanceOfRain}%</div>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl">{f.icon}</div>
                          <div className="text-sm font-bold text-gray-800 mt-1">{f.maxTempC}° / {f.minTempC}°C</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">Forecast data not available for this date yet.</p>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: AI ITINERARY GENERATOR */}
          {activeTab === "itinerary" && (
            <div className="space-y-6">
              {/* Controls Header */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-heritage font-bold text-gray-900 flex items-center space-x-2">
                    <Calendar className="text-amber-600" size={20} />
                    <span>Smart Weather-Aware Itinerary</span>
                  </h3>
                  <p className="text-xs text-gray-500">Select trip length to re-generate customized plan for {gemTitle}</p>
                </div>

                {/* Day selector pills */}
                <div className="flex items-center space-x-1.5 flex-wrap">
                  {[1, 2, 3, 4, 5].map(d => (
                    <button
                      key={d}
                      onClick={() => setTripDays(d)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        tripDays === d 
                          ? "bg-amber-600 text-white shadow-md" 
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {d} Day{d > 1 ? "s" : ""}
                    </button>
                  ))}
                </div>
              </div>

              {/* Itinerary Display */}
              {itineraryState.status === "loading" && (
                <div className="bg-white rounded-2xl p-12 text-center text-gray-600 space-y-3 border border-gray-100">
                  <RefreshCw className="animate-spin mx-auto text-amber-600" size={32} />
                  <p className="font-semibold text-gray-800">Creating your weather-aware itinerary for {gemTitle}...</p>
                </div>
              )}

              {itineraryState.status === "success" && itineraryState.data && (
                <div className="space-y-6">
                  {itineraryState.data.days?.map((dayObj) => (
                    <div key={dayObj.dayNumber} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-3 gap-2">
                        <div>
                          <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full uppercase">
                            Day {dayObj.dayNumber}
                          </span>
                          <h4 className="text-lg font-bold text-gray-900 mt-1">{dayObj.theme}</h4>
                        </div>
                        {dayObj.weatherTip && (
                          <div className="text-xs bg-blue-50 text-blue-800 p-2 rounded-xl border border-blue-100 flex items-center space-x-1.5">
                            <Info size={14} className="text-blue-500" />
                            <span>{dayObj.weatherTip}</span>
                          </div>
                        )}
                      </div>

                      {/* Activities Schedule */}
                      <div className="space-y-3 pt-2">
                        {dayObj.schedule?.map((act, actIdx) => (
                          <div key={actIdx} className="flex items-start space-x-3 p-3 rounded-xl bg-gray-50/70 hover:bg-amber-50/50 transition-colors">
                            <div className="bg-amber-100 text-amber-900 text-xs font-bold px-2.5 py-1 rounded-lg shrink-0 mt-0.5">
                              {act.time}
                            </div>
                            <div className="flex-1">
                              <h5 className="font-bold text-sm text-gray-900">{act.title}</h5>
                              <p className="text-xs text-gray-600 mt-0.5">{act.description}</p>
                            </div>
                            {act.cost && (
                              <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md shrink-0">
                                {act.cost}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {itineraryState.status === "error" && (
                <div className="bg-red-50 p-6 rounded-2xl border border-red-200 text-center text-red-800 space-y-2">
                  <AlertCircle className="mx-auto text-red-500" size={28} />
                  <p className="font-bold">Unable to generate the itinerary right now.</p>
                  <button onClick={() => fetchItinerary(tripDays)} className="text-xs bg-red-600 text-white px-4 py-2 rounded-xl font-semibold">
                    Retry Itinerary Generation
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: ROUTES & HOW TO REACH */}
          {activeTab === "routes" && (
            <div className="space-y-6">
              {/* Directions Header */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-heritage font-bold text-gray-900 flex items-center space-x-2">
                    <Navigation className="text-amber-600" size={20} />
                    <span>Best Routes & Directions</span>
                  </h3>
                  <p className="text-xs text-gray-600 mt-1">{calculateApproxDistance()}</p>
                </div>

                <button
                  onClick={handleOpenDirections}
                  className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:brightness-110 shadow-md transition-all flex items-center space-x-2"
                >
                  <Navigation size={18} />
                  <span>Get Directions on Map</span>
                  <ExternalLink size={14} />
                </button>
              </div>

              {/* How to Reach Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-start space-x-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                    <Car size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">By Car / Taxi</h4>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                      {gem?.how_to_reach || `Accessible via state highways. Local taxis and car rentals available from nearest major city.`}
                    </p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-start space-x-4">
                  <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                    <Bus size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">By Bus</h4>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                      State Transport Corporation buses and private coaches operate daily routes to nearest bus terminals.
                    </p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-start space-x-4">
                  <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                    <Train size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">By Train</h4>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                      Check Indian Railways IRCTC website for train connectivity to the nearest junction.
                    </p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-start space-x-4">
                  <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                    <Plane size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">By Flight</h4>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                      Fly into the nearest regional airport, then hire local transport or taxi to reach {gemTitle}.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: BOOK TICKETS & TRAVEL PROVIDERS */}
          {activeTab === "booking" && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
                <div>
                  <h3 className="text-lg font-heritage font-bold text-gray-900 flex items-center space-x-2">
                    <Train className="text-amber-600" size={20} />
                    <span>Official Booking Portals</span>
                  </h3>
                  <p className="text-xs text-gray-500">Book legitimate transport & stays with official Indian service providers.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                  <a 
                    href="https://www.irctc.co.in/" 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-4 bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-2xl transition-all flex flex-col justify-between space-y-3 group"
                  >
                    <div className="flex items-center justify-between">
                      <Train className="text-blue-600" size={24} />
                      <ExternalLink size={14} className="text-gray-400 group-hover:text-blue-600" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-gray-900">IRCTC Railway</div>
                      <div className="text-[11px] text-gray-500">Official Train Tickets</div>
                    </div>
                  </a>

                  <a 
                    href="https://www.redbus.in/" 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-4 bg-gray-50 hover:bg-red-50 border border-gray-200 hover:border-red-300 rounded-2xl transition-all flex flex-col justify-between space-y-3 group"
                  >
                    <div className="flex items-center justify-between">
                      <Bus className="text-red-600" size={24} />
                      <ExternalLink size={14} className="text-gray-400 group-hover:text-red-600" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-gray-900">redBus</div>
                      <div className="text-[11px] text-gray-500">Inter-city Bus Tickets</div>
                    </div>
                  </a>

                  <a 
                    href="https://www.makemytrip.com/flights/" 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-4 bg-gray-50 hover:bg-orange-50 border border-gray-200 hover:border-orange-300 rounded-2xl transition-all flex flex-col justify-between space-y-3 group"
                  >
                    <div className="flex items-center justify-between">
                      <Plane className="text-orange-600" size={24} />
                      <ExternalLink size={14} className="text-gray-400 group-hover:text-orange-600" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-gray-900">MakeMyTrip</div>
                      <div className="text-[11px] text-gray-500">Flight Bookings</div>
                    </div>
                  </a>

                  <a 
                    href="https://www.booking.com/" 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-4 bg-gray-50 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 rounded-2xl transition-all flex flex-col justify-between space-y-3 group"
                  >
                    <div className="flex items-center justify-between">
                      <Hotel className="text-emerald-600" size={24} />
                      <ExternalLink size={14} className="text-gray-400 group-hover:text-emerald-600" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-gray-900">Booking.com</div>
                      <div className="text-[11px] text-gray-500">Hotels & Homestays</div>
                    </div>
                  </a>
                </div>

                <div className="text-xs text-gray-500 bg-amber-50 p-4 rounded-xl border border-amber-200">
                  <span className="font-bold text-amber-900">Note: </span>
                  Always verify live schedules and availability directly on official provider portals before finalizing bookings.
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: NEARBY PLACES */}
          {activeTab === "nearby" && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
                <h3 className="text-lg font-heritage font-bold text-gray-900 flex items-center space-x-2">
                  <MapPin className="text-amber-600" size={20} />
                  <span>Attractions Near {gemTitle}</span>
                </h3>

                {gem?.nearby_attractions && gem.nearby_attractions.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {gem.nearby_attractions.map((place, pIdx) => {
                      const isAdded = addedItems.includes(place);
                      return (
                        <div key={pIdx} className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <MapPin className="text-amber-500" size={18} />
                            <span className="font-semibold text-sm text-gray-800">{place}</span>
                          </div>

                          <button
                            onClick={() => handleAddNearby(place)}
                            disabled={isAdded}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 transition-all ${
                              isAdded 
                                ? "bg-emerald-100 text-emerald-800 cursor-default" 
                                : "bg-amber-600 text-white hover:bg-amber-700"
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <CheckCircle size={14} />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <Plus size={14} />
                                <span>Add to Trip</span>
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">Explore surrounding viewpoints and local temples during your visit!</p>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Modal Bottom Bar */}
        <div className="bg-white border-t border-gray-200 p-4 px-6 flex flex-col sm:flex-row items-center justify-between gap-3 flex-shrink-0">
          <div className="flex items-center space-x-2 text-xs text-gray-500">
            <ShieldAlert size={14} className="text-amber-500" />
            <span>Real-time weather & route options powered by IndiaVerse services</span>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={handleAddToTrip}
              className="flex-1 sm:flex-none bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:brightness-110 shadow-md transition-all flex items-center justify-center space-x-2"
            >
              <Plus size={16} />
              <span>Add to My Trip</span>
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors"
            >
              Close
            </button>
          </div>
        </div>

      </motion.div>
    </div>
  );
};

export default PlanYourVisitModal;
