import { useState } from "react";
import axios from "axios";

interface StudentArea {
  area: string;
  near_universities: string[];
  avg_rent: string;
  commute_time: string;
  pros: string;
  cons: string;
}

interface CommuteInfo {
  from_area: string;
  to_university: string;
  commute_options: Record<string, string>;
  best_option: string;
  estimated_cost: string;
}

interface DeutschlandTicket {
  name: string;
  price: string;
  coverage: string;
  not_covered: string[];
  how_to_buy: string[];
  subscription_details: Record<string, string>;
  requirements: string[];
  tips: string[];
}

interface TransportResponse {
  analysis: string;
  intent: string;
  city: string;
  deutschland_ticket?: DeutschlandTicket;
  student_areas?: StudentArea[];
  commute?: CommuteInfo;
  transport_info?: any;
  search_results?: any[];
}

export default function TransportAgent() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [fromArea, setFromArea] = useState("");
  const [toUniversity, setToUniversity] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<TransportResponse | null>(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("info");

  const germanCities = [
    "Berlin", "Munich", "Hamburg", "Cologne", "Frankfurt", 
    "Stuttgart", "Düsseldorf", "Leipzig", "Dresden", "Hannover"
  ];

  const exampleQueries = {
    deutschland_ticket: "How do I buy and use the Deutschland-Ticket?",
    student_areas: "What are the best areas to live near university?",
    commute: "How to commute from Wedding to TU Berlin?",
    general: "How does public transport work in Berlin?"
  };

  const searchTransport = async () => {
    if (!query && !city) {
      setError("Please enter your question or select a city");
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await axios.post<TransportResponse>("http://127.0.0.1:8000/transport-assist", {
        query: query || `Help with transport in ${city}`,
        city: city || null,
        from_area: fromArea || null,
        to_university: toUniversity || null
      });
      setData(res.data);
    } catch (err: any) {
      console.error(err);
      if (err.response) {
        setError(`Server error: ${err.response.status} - ${err.response.data?.detail || "Unknown error"}`);
      } else if (err.request) {
        setError("Cannot connect to backend. Make sure the server is running on port 8000");
      } else {
        setError("Error: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    { icon: "🎫", label: "Deutschland-Ticket", query: "How to buy Deutschland-Ticket", color: "bg-green-500" },
    { icon: "🏠", label: "Student Areas", query: "Best student areas to live", color: "bg-blue-500" },
    { icon: "🚇", label: "Commute Help", query: "Best way to commute to university", color: "bg-purple-500" },
    { icon: "📱", label: "Transport Apps", query: "Best apps for public transport", color: "bg-orange-500" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gray-800/50 rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">🚆</span>
            <span className="text-sm text-gray-300">Navigate Germany with Ease</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Transport & City Navigator 🚆
          </h1>
          <p className="text-gray-400 mt-3 text-lg">
            Deutschland-Ticket, public transport routes, commute planning & student housing areas
          </p>
        </div>

        {/* Quick Actions */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {quickActions.map((action) => (
              <button
                key={action.label}
                onClick={() => setQuery(action.query)}
                className={`p-4 rounded-xl bg-gradient-to-r ${action.color} to-${action.color.split('-')[1]}-600 bg-opacity-20 hover:bg-opacity-30 transition-all transform hover:scale-[1.02]`}
              >
                <div className="text-2xl mb-2">{action.icon}</div>
                <div className="text-sm font-semibold">{action.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Search Section */}
        <div className="max-w-4xl mx-auto mb-6">
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <div className="space-y-4">
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g., How to buy Deutschland-Ticket? or Best areas to live near TU Berlin?"
                rows={2}
                className="w-full p-4 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-500 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              
              <div className="grid md:grid-cols-3 gap-4">
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                >
                  <option value="">Select City (Optional)</option>
                  {germanCities.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                
                <input
                  type="text"
                  placeholder="From Area (e.g., Wedding)"
                  value={fromArea}
                  onChange={(e) => setFromArea(e.target.value)}
                  className="p-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-500"
                />
                
                <input
                  type="text"
                  placeholder="To University (e.g., TU Berlin)"
                  value={toUniversity}
                  onChange={(e) => setToUniversity(e.target.value)}
                  className="p-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-500"
                />
              </div>
              
              <button
                onClick={searchTransport}
                disabled={loading}
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 p-4 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 transition-all"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Finding Best Routes...
                  </span>
                ) : (
                  "🚆 Get Transport Info"
                )}
              </button>
            </div>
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
          <div className="space-y-6">
            {/* AI Analysis */}
            <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-xl p-6 border border-green-500/20">
              <h2 className="text-xl font-semibold text-green-400 mb-3 flex items-center gap-2">
                <span>🤖</span> AI Transport Advisor
              </h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{data.analysis}</p>
            </div>

            {/* Deutschland Ticket Section */}
            {data.deutschland_ticket && (
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <h2 className="text-2xl font-semibold text-green-400 mb-4 flex items-center gap-2">
                  <span>🎫</span> {data.deutschland_ticket.name}
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <div className="mb-4 p-4 bg-green-500/10 rounded-lg">
                      <p className="text-3xl font-bold text-green-400">{data.deutschland_ticket.price}</p>
                      <p className="text-sm text-gray-400">Monthly subscription</p>
                    </div>
                    
                    <div className="mb-4">
                      <h3 className="font-semibold text-blue-400 mb-2">✅ What's Included</h3>
                      <p className="text-sm text-gray-300">{data.deutschland_ticket.coverage}</p>
                    </div>
                    
                    <div className="mb-4">
                      <h3 className="font-semibold text-red-400 mb-2">❌ Not Included</h3>
                      <div className="flex flex-wrap gap-2">
                        {data.deutschland_ticket.not_covered.map((item, idx) => (
                          <span key={idx} className="text-xs px-2 py-1 bg-red-500/20 text-red-400 rounded-full">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="mb-4">
                      <h3 className="font-semibold text-yellow-400 mb-2">📱 How to Buy</h3>
                      <ul className="list-disc list-inside space-y-1">
                        {data.deutschland_ticket.how_to_buy.map((method, idx) => (
                          <li key={idx} className="text-sm text-gray-300">{method}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="mb-4">
                      <h3 className="font-semibold text-purple-400 mb-2">📋 Requirements</h3>
                      <ul className="list-disc list-inside space-y-1">
                        {data.deutschland_ticket.requirements.map((req, idx) => (
                          <li key={idx} className="text-sm text-gray-300">{req}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="p-4 bg-yellow-500/10 rounded-lg">
                      <h3 className="font-semibold text-yellow-400 mb-2">💡 Pro Tips</h3>
                      <ul className="list-disc list-inside space-y-1">
                        {data.deutschland_ticket.tips.map((tip, idx) => (
                          <li key={idx} className="text-sm text-gray-300">{tip}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Student Areas Section */}
            {data.student_areas && (
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <h2 className="text-2xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
                  <span>🏠</span> Best Student Areas in {data.city}
                </h2>
                
                <div className="space-y-4">
                  {data.student_areas.map((area, idx) => (
                    <div key={idx} className="p-4 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-lg font-semibold text-white">{area.area}</h3>
                        <span className="text-sm font-bold text-green-400">{area.avg_rent}</span>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4 mb-3">
                        <div>
                          <p className="text-xs text-gray-400">Near Universities:</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {area.near_universities.map((uni, uidx) => (
                              <span key={uidx} className="text-xs px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded-full">
                                {uni}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400">Commute Time:</p>
                          <p className="text-sm text-yellow-400">{area.commute_time}</p>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-green-400">✓ Pros</p>
                          <p className="text-sm text-gray-300">{area.pros}</p>
                        </div>
                        <div>
                          <p className="text-xs text-red-400">✗ Cons</p>
                          <p className="text-sm text-gray-300">{area.cons}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Commute Info Section */}
            {data.commute && (
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <h2 className="text-2xl font-semibold text-purple-400 mb-4 flex items-center gap-2">
                  <span>⏰</span> Commute from {data.commute.from_area} to {data.commute.to_university}
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-yellow-400 mb-3">Transport Options</h3>
                    <div className="space-y-3">
                      {Object.entries(data.commute.commute_options).map(([mode, duration]) => (
                        <div key={mode} className="flex justify-between items-center p-3 bg-gray-700/30 rounded-lg">
                          <span className="font-medium">{mode}</span>
                          <span className="text-green-400">{duration}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <div className="p-4 bg-green-500/10 rounded-lg mb-4">
                      <p className="text-sm text-gray-400">Recommended</p>
                      <p className="font-semibold text-green-400">{data.commute.best_option}</p>
                    </div>
                    <div className="p-4 bg-blue-500/10 rounded-lg">
                      <p className="text-sm text-gray-400">Estimated Cost</p>
                      <p className="font-semibold text-blue-400">{data.commute.estimated_cost}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Transport Apps & Tips */}
            {data.transport_info && (
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <h2 className="text-xl font-semibold text-orange-400 mb-4">📱 Useful Apps & Resources</h2>
                <div className="flex flex-wrap gap-3">
                  {data.transport_info.apps?.map((app: string, idx: number) => (
                    <span key={idx} className="px-3 py-2 bg-gray-700 rounded-lg text-sm">
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mb-4"></div>
              <p className="text-gray-400">Finding best transport options...</p>
            </div>
          </div>
        )}

        {/* Initial State */}
        {!loading && !error && !data && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🚆</div>
            <p className="text-gray-400 text-lg">Your complete guide to German public transport</p>
            <p className="text-sm text-gray-500 mt-2">
              Deutschland-Ticket, commute planning, and finding the best areas to live
            </p>
            
            <div className="max-w-3xl mx-auto mt-8">
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div className="bg-gray-800/30 p-4 rounded-lg">
                  <div className="text-green-400 mb-2">🎫 Deutschland-Ticket Guide:</div>
                  <ul className="text-sm text-gray-400 space-y-2">
                    <li>• How to buy for €49/month</li>
                    <li>• What's included (all local transport)</li>
                    <li>• Cancellation policy and tips</li>
                    <li>• Student discounts vs semester ticket</li>
                  </ul>
                </div>
                <div className="bg-gray-800/30 p-4 rounded-lg">
                  <div className="text-blue-400 mb-2">🏠 Student Housing Areas:</div>
                  <ul className="text-sm text-gray-400 space-y-2">
                    <li>• Best neighborhoods near universities</li>
                    <li>• Rent prices and commute times</li>
                    <li>• Pros and cons of each area</li>
                    <li>• Tips for finding affordable housing</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}