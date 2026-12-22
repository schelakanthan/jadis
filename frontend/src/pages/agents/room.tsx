import { useState } from "react";
import axios from "axios";

interface Room {
  title: string;
  description: string;
  price: string;
  size: string;
  location: string;
  room_type: string;
  link: string;
  is_wg: boolean;
  is_furnished: boolean;
  utilities_included: boolean;
}

interface RoomResponse {
  analysis: string;
  rooms: Room[];
  filters: {
    city: string;
    maxPrice: string;
    roomType: string;
  };
  total_found: number;
}

export default function RoomAgent() {
  const [filters, setFilters] = useState({
    city: "",
    maxPrice: "",
    roomType: "all"
  });
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<RoomResponse | null>(null);
  const [error, setError] = useState("");

  const searchRooms = async () => {
    if (!filters.city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await axios.post<RoomResponse>("http://127.0.0.1:8000/find-rooms", filters);
      setData(res.data);
      
      if (res.data.rooms.length === 0) {
        setError("No rooms found. Try different filters or a different city.");
      }
    } catch (err: any) {
      console.error(err);
      if (err.response) {
        setError(`Server error: ${err.response.status} - ${err.response.data?.detail || "Unknown error"}`);
      } else if (err.request) {
        setError("Cannot connect to backend. Make sure the server is running on port 8000");
      } else {
        setError("Error searching rooms: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      searchRooms();
    }
  };

  const formatPrice = (price: string) => {
    if (!price) return "Price on request";
    return `${price}€`;
  };

  const getRoomTypeBadge = (roomType: string, isWg: boolean) => {
    if (isWg) return { color: "bg-green-500/20 text-green-400", text: "WG Room" };
    if (roomType === "Studio") return { color: "bg-purple-500/20 text-purple-400", text: "Studio" };
    if (roomType === "Apartment") return { color: "bg-blue-500/20 text-blue-400", text: "Apartment" };
    return { color: "bg-gray-500/20 text-gray-400", text: roomType };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gray-800/50 rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">🏠</span>
            <span className="text-sm text-gray-300">German Housing Assistant</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-400 via-blue-400 to-green-400 bg-clip-text text-transparent">
            Room Finder Agent 🏠
          </h1>
          <p className="text-gray-400 mt-3 text-lg">
            Find apartments, WG rooms, and studios in Germany
          </p>
          <div className="flex justify-center gap-2 mt-4 text-sm text-gray-500">
            <span className="px-2 py-1 bg-gray-800/30 rounded">🏢 WG Zimmer</span>
            <span className="px-2 py-1 bg-gray-800/30 rounded">🏠 Apartments</span>
            <span className="px-2 py-1 bg-gray-800/30 rounded">📐 Studios</span>
            <span className="px-2 py-1 bg-gray-800/30 rounded">⚡ Warm rent</span>
          </div>
        </div>

        {/* Search Filters */}
        <div className="max-w-3xl mx-auto bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 mb-8">
          <h2 className="text-lg font-semibold text-gray-300 mb-4">Search Filters</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                City <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g., Berlin, Munich, Hamburg"
                value={filters.city}
                onChange={(e) => setFilters({...filters, city: e.target.value})}
                onKeyPress={handleKeyPress}
                className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-500 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Max Price (€/month)
              </label>
              <input
                type="number"
                placeholder="e.g., 800"
                value={filters.maxPrice}
                onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
                className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-500 focus:ring-2 focus:ring-green-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Room Type
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { value: "all", label: "All", icon: "🏠" },
                  { value: "wg", label: "WG Room", icon: "👥" },
                  { value: "apartment", label: "Apartment", icon: "🏢" },
                  { value: "studio", label: "Studio", icon: "📐" }
                ].map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setFilters({...filters, roomType: type.value})}
                    className={`p-3 rounded-lg transition-all ${
                      filters.roomType === type.value
                        ? "bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg"
                        : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                    }`}
                  >
                    <div className="text-xl mb-1">{type.icon}</div>
                    <div className="text-xs">{type.label}</div>
                  </button>
                ))}
              </div>
            </div>
            
            <button
              onClick={searchRooms}
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-500 to-blue-500 p-4 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 transition-all transform hover:scale-[1.02]"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Searching...
                </span>
              ) : (
                "🔍 Find Rooms"
              )}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-3xl mx-auto mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
            <p className="text-red-400 text-sm text-center">{error}</p>
          </div>
        )}

        {/* Results */}
        {data && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* AI Analysis Column */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold text-green-400 mb-4 flex items-center gap-2">
                <span>🤖</span> AI Housing Advisor Analysis
              </h2>
              <div className="prose prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-sm text-gray-300 font-sans leading-relaxed">
                  {data.analysis}
                </pre>
              </div>
              
              {/* Renting Tips */}
              <div className="mt-6 p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                <h3 className="text-sm font-semibold text-green-400 mb-2">🏠 Renting Tips for Germany</h3>
                <ul className="text-xs text-gray-400 space-y-1">
                  <li>• Prepare Schufa credit check (available at Postbank)</li>
                  <li>• Get Mietschuldenfreiheitsbescheinigung from previous landlord</li>
                  <li>• Have proof of income or blocked account (Sperrkonto)</li>
                  <li>• Join a Mieterverein (tenants' association) for legal protection</li>
                  <li>• "Warm" rent includes utilities, "Kalt" does not</li>
                </ul>
              </div>
            </div>

            {/* Room Listings Column */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-blue-400 flex items-center gap-2">
                  <span>📋</span> Available Rooms
                </h2>
                <span className="text-sm text-gray-400">{data.total_found} listings found</span>
              </div>
              
              {/* Active Filters Display */}
              <div className="flex gap-2 mb-4 flex-wrap">
                {data.filters.city && (
                  <span className="text-xs px-2 py-1 bg-gray-700 rounded-full">
                    📍 {data.filters.city}
                  </span>
                )}
                {data.filters.maxPrice && (
                  <span className="text-xs px-2 py-1 bg-gray-700 rounded-full">
                    💰 ≤{data.filters.maxPrice}€
                  </span>
                )}
                {data.filters.roomType !== "all" && (
                  <span className="text-xs px-2 py-1 bg-gray-700 rounded-full">
                    🏠 {data.filters.roomType === "wg" ? "WG" : data.filters.roomType}
                  </span>
                )}
              </div>
              
              {/* Room Cards */}
              <div className="space-y-4 max-h-[600px] overflow-y-auto custom-scrollbar">
                {data.rooms.map((room, i) => {
                  const badge = getRoomTypeBadge(room.room_type, room.is_wg);
                  return (
                    <div 
                      key={i} 
                      className="p-4 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-all cursor-pointer group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-blue-400 font-semibold hover:text-blue-300 flex-1">
                          {room.title}
                        </h3>
                        <span className={`text-xs px-2 py-1 rounded-full ml-2 ${badge.color}`}>
                          {badge.text}
                        </span>
                      </div>
                      
                      <p className="text-sm text-gray-400 mb-2 flex items-center gap-2">
                        <span>📍 {room.location}</span>
                        {room.size && <span>📐 {room.size}</span>}
                      </p>
                      
                      <p className="text-xs text-gray-500 mb-3 line-clamp-2">
                        {room.description}
                      </p>
                      
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="text-xl font-bold text-green-400">
                            {formatPrice(room.price)}
                          </span>
                          {room.utilities_included && (
                            <span className="text-xs text-gray-400 ml-2">(warm)</span>
                          )}
                        </div>
                        <a 
                          href={room.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-400 text-sm hover:text-blue-300 transition-colors"
                        >
                          View Details →
                        </a>
                      </div>
                      
                      {/* Amenities */}
                      <div className="flex gap-2 mt-3">
                        {room.is_furnished && (
                          <span className="text-xs px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded-full">
                            Furnished
                          </span>
                        )}
                        {room.utilities_included && (
                          <span className="text-xs px-2 py-0.5 bg-green-500/20 text-green-400 rounded-full">
                            Utilities Included
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mb-4"></div>
              <p className="text-gray-400">Searching for available rooms...</p>
            </div>
          </div>
        )}

        {/* Initial State */}
        {!loading && !error && !data && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🏠</div>
            <p className="text-gray-400">Search for rooms and apartments in Germany</p>
            <p className="text-sm text-gray-500 mt-2">
              Enter a city name and filters to find your perfect home
            </p>
            <div className="mt-6 flex justify-center gap-4 text-xs text-gray-500">
              <div className="text-center">
                <div className="text-2xl mb-1">📍</div>
                <div>Popular cities: Berlin, Munich, Hamburg, Cologne, Frankfurt</div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #1f2937;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #4b5563;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #6b7280;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}