import React, { useState, useEffect, useRef } from "react";
import { Search, MapPin, Loader, X } from "lucide-react";

const SearchLocation = ({ onLocationSelect, placeholder, className }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchNominatim = async (searchQuery) => {
    if (!searchQuery || searchQuery.length < 3) {
      setResults([]);
      return;
    }
    
    setLoading(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          searchQuery
        )}&countrycodes=in&limit=5`
      );
      const data = await response.json();
      
      const formattedResults = data.map((item) => ({
        id: item.place_id,
        name: item.display_name.split(",")[0],
        address: item.display_name,
        type: item.type || item.class,
        coords: [parseFloat(item.lat), parseFloat(item.lon)],
        zoom: item.type === "city" || item.class === "place" ? 12 : 15,
      }));
      
      setResults(formattedResults);
      setShowDropdown(true);
    } catch (error) {
      console.error("Error fetching location data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    if (value.trim().length >= 3) {
      timeoutRef.current = setTimeout(() => {
        searchNominatim(value.trim());
      }, 500);
    } else {
      setResults([]);
      setShowDropdown(false);
    }
  };

  const handleSelect = (item) => {
    setQuery(item.name);
    setShowDropdown(false);
    onLocationSelect(item);
  };

  const clearSearch = () => {
    setQuery("");
    setResults([]);
    setShowDropdown(false);
  };

  return (
    <div className={`relative ${className || ""}`} ref={dropdownRef}>
      <div className="relative flex items-center">
        <Search className="absolute left-3 w-5 h-5 text-indigo-400" />
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder={placeholder || "Search location..."}
          className="w-full bg-black/40 border border-indigo-500/30 rounded-xl py-3 pl-10 pr-10 text-white placeholder-indigo-300/50 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all backdrop-blur-sm"
          onFocus={() => {
            if (results.length > 0) setShowDropdown(true);
          }}
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 p-1 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-4 h-4 text-indigo-300" />
          </button>
        )}
      </div>

      {/* Dropdown Results */}
      {showDropdown && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-black/90 backdrop-blur-xl border border-indigo-500/30 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] overflow-hidden z-50 max-h-80 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center p-4 text-cyan-400">
              <Loader className="w-5 h-5 animate-spin mr-2" />
              <span className="text-sm">Searching India...</span>
            </div>
          ) : results.length > 0 ? (
            <ul className="py-2">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleSelect(item)}
                    className="w-full text-left px-4 py-3 hover:bg-indigo-500/20 transition-colors flex items-start gap-3 border-b border-white/5 last:border-0"
                  >
                    <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white text-sm">
                        {item.name}
                      </div>
                      <div className="text-xs text-indigo-300/70 mt-0.5 line-clamp-1">
                        {item.address}
                      </div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ) : query.length >= 3 ? (
            <div className="p-4 text-center text-sm text-indigo-300/70">
              No places found for "{query}"
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default SearchLocation;
