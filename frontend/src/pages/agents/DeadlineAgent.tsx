import { useState, useEffect } from "react";
import axios from "axios";

interface Deadline {
  title: string;
  description: string;
  date: string;
  category: string;
  priority: string;
  preparation_time: string;
  documents_needed: string[];
  link?: string;
  days_until?: number;
  status?: string;
}

interface DeadlineResponse {
  analysis: string;
  deadlines: Deadline[];
  upcoming: Deadline[];
  category: string;
  total_deadlines: number;
}

export default function DeadlineAgent() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<DeadlineResponse | null>(null);
  const [error, setError] = useState("");
  const [viewMode, setViewMode] = useState<"all" | "upcoming">("upcoming");
  const [customDeadline, setCustomDeadline] = useState({
    title: "",
    date: "",
    category: "custom",
    priority: "medium"
  });
  const [showAddForm, setShowAddForm] = useState(false);

  const categories = [
    { id: "all", name: "All Deadlines", icon: "📅", color: "gray" },
    { id: "visa", name: "Visa", icon: "🛂", color: "red" },
    { id: "university", name: "University", icon: "🎓", color: "purple" },
    { id: "insurance", name: "Insurance", icon: "🏥", color: "blue" },
    { id: "housing", name: "Housing", icon: "🏠", color: "green" }
  ];

  const exampleQueries = {
    visa: "When should I apply for student visa?",
    university: "What are university application deadlines?",
    insurance: "When do I need health insurance by?",
    housing: "When to start looking for housing?"
  };

  const searchDeadlines = async () => {
    if (!query.trim() && selectedCategory === "all") {
      setError("Please enter what deadlines you want to track");
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await axios.post<DeadlineResponse>("http://127.0.0.1:8000/deadline-tracker", {
        query: query || `show me ${selectedCategory} deadlines`,
        category: selectedCategory === "all" ? null : selectedCategory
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

  const addCustomDeadline = async () => {
    if (!customDeadline.title || !customDeadline.date) {
      alert("Please fill in title and date");
      return;
    }

    try {
      await axios.post("http://127.0.0.1:8000/deadlines/custom", customDeadline);
      alert("Deadline added successfully!");
      setCustomDeadline({ title: "", date: "", category: "custom", priority: "medium" });
      setShowAddForm(false);
      searchDeadlines(); // Refresh deadlines
    } catch (err) {
      console.error(err);
      alert("Failed to add deadline");
    }
  };

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case "high": return "bg-red-500/20 text-red-400 border-red-500/20";
      case "medium": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/20";
      default: return "bg-green-500/20 text-green-400 border-green-500/20";
    }
  };

  const getStatusIcon = (daysUntil?: number, status?: string) => {
    if (status === "rolling") return "🔄";
    if (daysUntil === 0) return "⚠️";
    if (daysUntil && daysUntil <= 7) return "🔴";
    if (daysUntil && daysUntil <= 30) return "🟡";
    if (daysUntil && daysUntil > 30) return "🟢";
    return "📅";
  };

  const getDaysText = (daysUntil?: number) => {
    if (!daysUntil && daysUntil !== 0) return "Rolling deadline";
    if (daysUntil === 0) return "Due today!";
    if (daysUntil === 1) return "Tomorrow";
    return `${daysUntil} days left`;
  };

  const deadlinesToShow = viewMode === "upcoming" && data?.upcoming 
    ? data.upcoming 
    : data?.deadlines || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gray-800/50 rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">📅</span>
            <span className="text-sm text-gray-300">Never Miss Important Dates</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Deadline Tracker Agent 📅
          </h1>
          <p className="text-gray-400 mt-3 text-lg">
            Track visas, university applications, insurance, and housing deadlines
          </p>
        </div>

        {/* Category Selector */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  if (cat.id !== "all") {
                    setQuery(exampleQueries[cat.id as keyof typeof exampleQueries] || "");
                  }
                }}
                className={`p-4 rounded-xl transition-all transform hover:scale-[1.02] ${
                  selectedCategory === cat.id
                    ? `bg-gradient-to-r from-${cat.color}-500 to-${cat.color}-600 shadow-lg`
                    : "bg-gray-800/50 border border-gray-700 hover:bg-gray-700/50"
                }`}
              >
                <div className="text-2xl mb-2">{cat.icon}</div>
                <div className="font-semibold text-sm">{cat.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Search Box */}
        <div className="max-w-3xl mx-auto mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`e.g., ${exampleQueries[selectedCategory as keyof typeof exampleQueries] || "When to apply for student visa?"}`}
                className="w-full p-4 rounded-lg bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                disabled={loading}
              />
              {loading && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
                </div>
              )}
            </div>
            <button
              onClick={searchDeadlines}
              disabled={loading}
              className="bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 transition-all"
            >
              🔍 Track Deadlines
            </button>
          </div>
        </div>

        {/* View Toggle & Add Button */}
        {data && (
          <div className="max-w-4xl mx-auto mb-6 flex justify-between items-center">
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode("upcoming")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  viewMode === "upcoming"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                }`}
              >
                ⏰ Upcoming ({data.upcoming?.length || 0})
              </button>
              <button
                onClick={() => setViewMode("all")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  viewMode === "all"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                }`}
              >
                📋 All Deadlines ({data.total_deadlines})
              </button>
            </div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm hover:bg-green-500/30 transition-all"
            >
              + Add Custom Deadline
            </button>
          </div>
        )}

        {/* Add Custom Deadline Form */}
        {showAddForm && (
          <div className="max-w-2xl mx-auto mb-6 p-4 bg-gray-800/50 rounded-xl border border-gray-700">
            <h3 className="text-lg font-semibold text-green-400 mb-3">Add Custom Deadline</h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Deadline title"
                value={customDeadline.title}
                onChange={(e) => setCustomDeadline({...customDeadline, title: e.target.value})}
                className="w-full p-2 rounded bg-gray-700 border border-gray-600"
              />
              <input
                type="date"
                value={customDeadline.date}
                onChange={(e) => setCustomDeadline({...customDeadline, date: e.target.value})}
                className="w-full p-2 rounded bg-gray-700 border border-gray-600"
              />
              <select
                value={customDeadline.priority}
                onChange={(e) => setCustomDeadline({...customDeadline, priority: e.target.value})}
                className="w-full p-2 rounded bg-gray-700 border border-gray-600"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
              <button
                onClick={addCustomDeadline}
                className="w-full bg-green-500 p-2 rounded font-semibold hover:bg-green-600"
              >
                Save Deadline
              </button>
            </div>
          </div>
        )}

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
              <h2 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
                <span>🤖</span> AI Deadline Advisor
              </h2>
              <div className="prose prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-sm text-gray-300 font-sans leading-relaxed">
                  {data.analysis}
                </pre>
              </div>
              
              {/* Preparation Tips */}
              <div className="mt-6 p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
                <h3 className="text-sm font-semibold text-purple-400 mb-2">💡 Pro Tips</h3>
                <ul className="text-xs text-gray-400 space-y-1">
                  <li>• Set reminders 1 week before each deadline</li>
                  <li>• Prepare documents at least 2 weeks in advance</li>
                  <li>• Check official websites for exact dates</li>
                  <li>• Apply early for rolling admission deadlines</li>
                </ul>
              </div>
            </div>

            {/* Deadlines List Column */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold text-purple-400 mb-4 flex items-center gap-2">
                <span>📋</span> Deadlines
              </h2>
              
              {deadlinesToShow.length === 0 ? (
                <div className="text-center py-8 text-gray-400">
                  <p>No deadlines found for this category</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[600px] overflow-y-auto custom-scrollbar">
                  {deadlinesToShow.map((deadline, idx) => (
                    <div 
                      key={idx} 
                      className="p-4 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-all"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{getStatusIcon(deadline.days_until, deadline.status)}</span>
                          <h3 className="font-semibold text-white">{deadline.title}</h3>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(deadline.priority)}`}>
                          {deadline.priority} priority
                        </span>
                      </div>
                      
                      <p className="text-sm text-gray-400 mb-3">{deadline.description}</p>
                      
                      <div className="grid grid-cols-2 gap-2 mb-3">
                        <div className="text-xs">
                          <span className="text-gray-500">📅 Date:</span>
                          <span className="text-gray-300 ml-2">
                            {deadline.date === "rolling" ? "Rolling" : deadline.date}
                          </span>
                        </div>
                        <div className="text-xs">
                          <span className="text-gray-500">⏰ Status:</span>
                          <span className={`ml-2 font-semibold ${
                            deadline.days_until === 0 ? "text-red-400" :
                            deadline.days_until && deadline.days_until <= 7 ? "text-orange-400" :
                            deadline.days_until && deadline.days_until <= 30 ? "text-yellow-400" :
                            "text-green-400"
                          }`}>
                            {getDaysText(deadline.days_until)}
                          </span>
                        </div>
                      </div>
                      
                      {deadline.preparation_time && (
                        <div className="text-xs text-gray-400 mb-2">
                          ⏱️ Preparation time: {deadline.preparation_time}
                        </div>
                      )}
                      
                      {deadline.documents_needed && deadline.documents_needed.length > 0 && (
                        <div className="mt-2">
                          <p className="text-xs text-gray-500 mb-1">📄 Required documents:</p>
                          <div className="flex flex-wrap gap-1">
                            {deadline.documents_needed.map((doc, dIdx) => (
                              <span key={dIdx} className="text-xs px-2 py-0.5 bg-gray-600 rounded-full">
                                {doc}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {deadline.link && (
                        <a 
                          href={deadline.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-xs text-blue-400 hover:text-blue-300 mt-3 inline-block"
                        >
                          More info →
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-gray-400">Fetching deadlines...</p>
            </div>
          </div>
        )}

        {/* Initial State */}
        {!loading && !error && !data && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📅</div>
            <p className="text-gray-400 text-lg">Never miss important deadlines in Germany</p>
            <p className="text-sm text-gray-500 mt-2">
              Select a category above or ask about specific deadlines
            </p>
            <div className="mt-8 max-w-2xl mx-auto">
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div className="bg-gray-800/30 p-4 rounded-lg">
                  <div className="text-red-400 mb-2">🛂 Visa Deadlines:</div>
                  <ul className="text-sm text-gray-400 space-y-2">
                    <li>• Student visa application (July 15 / Jan 15)</li>
                    <li>• Visa extension (4-6 weeks before expiry)</li>
                    <li>• Blue Card application timelines</li>
                  </ul>
                </div>
                <div className="bg-gray-800/30 p-4 rounded-lg">
                  <div className="text-purple-400 mb-2">🎓 University Deadlines:</div>
                  <ul className="text-sm text-gray-400 space-y-2">
                    <li>• Winter semester: July 15</li>
                    <li>• Summer semester: January 15</li>
                    <li>• DAAD scholarships: October 15</li>
                  </ul>
                </div>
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
      `}</style>
    </div>
  );
}