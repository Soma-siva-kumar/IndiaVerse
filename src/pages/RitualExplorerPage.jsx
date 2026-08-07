import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Clock,
  Users,
  MapPin,
  Gift,
  History,
  Sparkles,
} from "lucide-react";
import { ritualDetailsData } from "../utils/ritualDetailsData";
import { ASSETS } from "../constants/assets";
import { searchYouTubeVideos } from "../services/youtubeService";

const RitualExplorerPage = () => {
  const [selectedState, setSelectedState] = useState(null);
  const [selectedRitual, setSelectedRitual] = useState(null);
  const [youtubeVideos, setYoutubeVideos] = useState([]);
  const [loadingVideos, setLoadingVideos] = useState(false);

  const states = Object.keys(ritualDetailsData).sort();
  const rituals = selectedState ? Object.keys(ritualDetailsData[selectedState]) : [];
  const ritualDetails =
    selectedState && selectedRitual
      ? ritualDetailsData[selectedState][selectedRitual]
      : null;

  const handleStateChange = (state) => {
    setSelectedState(state);
    setSelectedRitual(null);
  };

  const handleRitualChange = (ritual) => {
    setSelectedRitual(ritual);
  };

  // Fetch YouTube Videos when ritual changes
  useEffect(() => {
    const fetchVideos = async () => {
      if (ritualDetails && ritualDetails.videos) {
        setLoadingVideos(true);
        const fetchedVideos = await searchYouTubeVideos(ritualDetails.videos, 2);
        setYoutubeVideos(fetchedVideos);
        setLoadingVideos(false);
      } else {
        setYoutubeVideos([]);
      }
    };
    fetchVideos();
  }, [ritualDetails]);

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section with Video Background */}
      <div className="relative h-screen w-full overflow-hidden">
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
             src={ASSETS.RITUALS_VIDEO}
            controls
          />
          
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/20" />

        {/* Animated Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-transparent to-pink-900/30" />

        {/* Content - Centered */}
        <div className="relative h-full flex flex-col items-center justify-center px-4 z-10">
          {/* Animated Title */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-8 max-w-4xl"
          >
            <h1 className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-6 drop-shadow-lg">
              Rituals
              Explorer
            </h1>
            <p className="text-2xl md:text-3xl text-white/90 drop-shadow-lg leading-relaxed">
              Dive deep into India's sacred rituals, their history, and cultural
              significance across all 29 states
            </p>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-32 text-white/60"
          >
            <ChevronDown size={40} className="animate-pulse" />
          </motion.div>
        </div>

        {/* Dropdowns - Positioned at Bottom of Video Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="absolute bottom-0 left-0 right-0 z-20"
        >
          <div className="bg-gradient-to-t from-black via-black/80 to-transparent pt-16 pb-8 px-4">
            <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-6">
              {/* State Dropdown */}
              <div>
                <label className="block text-lg font-bold text-white mb-3">
                  🏛️ Select State
                </label>
                <div className="relative">
                  <select
                    value={selectedState || ""}
                    onChange={(e) => handleStateChange(e.target.value)}
                    className="w-full px-6 py-4 border-2 border-purple-500 rounded-2xl focus:border-purple-300 focus:ring-2 focus:ring-purple-300 outline-none appearance-none bg-white/95 cursor-pointer font-semibold text-gray-900 hover:bg-white transition-all duration-200"
                  >
                    <option value="">Choose a state...</option>
                    {states.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-4 text-purple-500 pointer-events-none size-6" />
                </div>
              </div>

              {/* Ritual Dropdown */}
              <div>
                <label className="block text-lg font-bold text-white mb-3">
                   Select Ritual
                </label>
                <div className="relative">
                  <select
                    value={selectedRitual || ""}
                    onChange={(e) => handleRitualChange(e.target.value)}
                    disabled={!selectedState}
                    className="w-full px-6 py-4 border-2 border-pink-500 rounded-2xl focus:border-pink-300 focus:ring-2 focus:ring-pink-300 outline-none appearance-none bg-white/95 cursor-pointer font-semibold text-gray-900 hover:bg-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="">
                      {selectedState ? "Choose a ritual..." : "Select state first"}
                    </option>
                    {rituals.map((ritual) => (
                      <option key={ritual} value={ritual}>
                        {ritual}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-4 text-pink-500 pointer-events-none size-6" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Ritual Details - Below Video */}
      {ritualDetails && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="py-12 px-4 bg-gradient-to-br from-purple-50 via-pink-50 to-red-50"
        >
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Main Card */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-l-8 border-purple-600">
              {/* Header */}
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white">
                <h2 className="text-5xl font-bold mb-3">{selectedRitual}</h2>
                <p className="text-xl opacity-90">{ritualDetails.description}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="bg-white/20 px-4 py-2 rounded-full text-sm backdrop-blur-sm">
                    📍 {selectedState}
                  </span>
                  <span className="bg-white/20 px-4 py-2 rounded-full text-sm backdrop-blur-sm">
                    ⏱️ {ritualDetails.duration}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 space-y-8">
                {/* History */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-blue-50 rounded-2xl p-6 border-l-4 border-blue-500"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <History className="text-blue-600" size={28} />
                    <h3 className="text-2xl font-bold text-gray-900">History</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {ritualDetails.history}
                  </p>
                </motion.div>

                {/* Significance */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-yellow-50 rounded-2xl p-6 border-l-4 border-yellow-500"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <Sparkles className="text-yellow-600" size={28} />
                    <h3 className="text-2xl font-bold text-gray-900">
                      Significance
                    </h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {ritualDetails.significance}
                  </p>
                </motion.div>

                {/* Cultural Importance */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-purple-50 rounded-2xl p-6 border-l-4 border-purple-500"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <Sparkles className="text-purple-600" size={28} />
                    <h3 className="text-2xl font-bold text-gray-900">
                      Cultural Importance
                    </h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {ritualDetails.culturalImportance}
                  </p>
                </motion.div>

                {/* Process */}
                {ritualDetails.process && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-green-50 rounded-2xl p-6 border-l-4 border-green-500"
                  >
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      Step-by-Step Process
                    </h3>
                    <ol className="space-y-3">
                      {ritualDetails.process.map((step, idx) => (
                        <li key={idx} className="flex items-start space-x-4">
                          <span className="bg-green-600 text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">
                            {idx + 1}
                          </span>
                          <span className="text-gray-700 pt-2 text-lg">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </motion.div>
                )}

                {/* Quick Facts Grid */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="grid md:grid-cols-2 gap-4"
                >
                  <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-6 border border-blue-200">
                    <div className="flex items-center space-x-3 mb-2">
                      <Clock className="text-blue-600" size={24} />
                      <h4 className="font-bold text-gray-900">Duration</h4>
                    </div>
                    <p className="text-gray-700 text-lg">{ritualDetails.duration}</p>
                  </div>

                  <div className="bg-gradient-to-br from-red-100 to-red-50 rounded-2xl p-6 border border-red-200">
                    <div className="flex items-center space-x-3 mb-2">
                      <Users className="text-red-600" size={24} />
                      <h4 className="font-bold text-gray-900">Participants</h4>
                    </div>
                    <p className="text-gray-700 text-lg">{ritualDetails.participants}</p>
                  </div>

                  <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-2xl p-6 border border-green-200">
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ritualDetails.region + " India")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block hover:opacity-80 transition-opacity"
                      title="View Region on Google Maps"
                    >
                      <div className="flex items-center space-x-3 mb-2">
                        <MapPin className="text-green-600" size={24} />
                        <h4 className="font-bold text-gray-900">Region</h4>
                      </div>
                      <p className="text-gray-700 text-lg hover:text-green-700 transition-colors">{ritualDetails.region}</p>
                    </a>
                  </div>

                  <div className="bg-gradient-to-br from-purple-100 to-purple-50 rounded-2xl p-6 border border-purple-200">
                    <div className="flex items-center space-x-3 mb-2">
                      <Gift className="text-purple-600" size={24} />
                      <h4 className="font-bold text-gray-900">Offerings</h4>
                    </div>
                    <p className="text-gray-700 text-lg">{ritualDetails.offerings}</p>
                  </div>
                </motion.div>

                {/* Best Time */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="bg-gradient-to-r from-orange-100 to-pink-100 rounded-2xl p-6 border-2 border-orange-300"
                >
                  <h4 className="font-bold text-gray-900 mb-2 text-lg">
                    🎯 Best Time to Witness
                  </h4>
                  <p className="text-gray-700 mb-4 text-lg">
                    {ritualDetails.bestTime}
                  </p>
                  <div className="bg-white rounded-lg p-4 border border-orange-200 mt-4">
                    {loadingVideos ? (
                      <div className="animate-pulse space-y-4">
                        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                        <div className="grid grid-cols-2 gap-4 mt-2">
                          <div className="h-24 bg-gray-200 rounded w-full"></div>
                          <div className="h-24 bg-gray-200 rounded w-full"></div>
                        </div>
                      </div>
                    ) : youtubeVideos.length > 0 ? (
                      <div>
                        <p className="text-sm text-gray-600 font-bold mb-3 flex items-center gap-2">
                          <span className="text-red-500">▶</span> Related Videos
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {youtubeVideos.map((video) => (
                            <div key={video.id.videoId} className="rounded-lg overflow-hidden border border-gray-100 shadow-sm">
                              <iframe
                                width="100%"
                                height="160"
                                src={`https://www.youtube.com/embed/${video.id.videoId}`}
                                title={video.snippet.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                              ></iframe>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-gray-600">
                        💡 <strong>Search on YouTube:</strong> "{ritualDetails.videos}"
                      </p>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Empty State */}
      {!ritualDetails && (
        
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  className="py-16 px-4 bg-gradient-to-br from-purple-50 via-pink-50 to-red-50"
>
 <div className="text-center max-w-3xl mx-auto">
    
    <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
      Select a state and ritual to explore
    </h2>
    <p className="text-2xl md:text-3xl text-gray-700 font-semibold mb-4">
      Discover the rich history, significance, and process
    </p>
    <p className="text-xl md:text-2xl text-gray-600">
      of India's sacred traditions across all 29 states
    </p>
  </div>
</motion.div>

      )}
    </div>
  );
};

export default RitualExplorerPage;
