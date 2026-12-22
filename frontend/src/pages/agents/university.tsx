import { useState, useEffect } from "react";
import axios from "axios";

interface University {
  name: string;
  university: string;
  location: string;
  degree: string;
  language: string;
  fees: string;
  semester: string;
  apply_link: string;
  description: string;
  tuition_free: boolean;
  english_programs: boolean;
}

interface Filters {
  degree: string;
  language: string;
  fees: string;
  semester: string;
  subject: string;
  location: string;
}

interface SearchResponse {
  analysis: string;
  universities: University[];
  filters_applied: any;
  total_found: number;
  total_in_database: number;
  raw_sample: any[];
}

export default function UniversityAgent() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [universities, setUniversities] = useState<University[]>([]);
  const [analysis, setAnalysis] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [totalFound, setTotalFound] = useState(0);
  const [totalInDB, setTotalInDB] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [displayLimit, setDisplayLimit] = useState(20);
  const [showFilters, setShowFilters] = useState(false);
  const [groqStatus, setGroqStatus] = useState<{ groq_configured: boolean } | null>(null);
  const [filters, setFilters] = useState<Filters>({
    degree: "both",
    language: "both",
    fees: "any",
    semester: "both",
    subject: "",
    location: "",
  });

  // Check GROQ status on load
  useEffect(() => {
    axios.get("http://127.0.0.1:8000/groq-status")
      .then(res => setGroqStatus(res.data))
      .catch(() => setGroqStatus({ groq_configured: false }));

    // Get database stats
    axios.get("http://127.0.0.1:8000/universities/stats")
      .then(res => setTotalInDB(res.data.total_programs || 0))
      .catch(() => {});
  }, []);

  const searchUniversities = async (overrideQuery?: string, overrideFilters?: Filters) => {
    const q = (overrideQuery ?? query).trim();
    if (!q) return;

    const f = overrideFilters ?? filters;

    setLoading(true);
    setError("");
    setShowAll(false);
    setDisplayLimit(20);

    try {
      // Build search query with filters
      let searchQuery = q;
      if (f.degree !== "both") searchQuery += ` ${f.degree}`;
      if (f.language !== "both") searchQuery += ` ${f.language}`;
      if (f.fees === "free") searchQuery += ` no fees`;
      if (f.semester !== "both") searchQuery += ` ${f.semester}`;
      if (f.subject) searchQuery += ` ${f.subject}`;
      if (f.location) searchQuery += ` ${f.location}`;

      // Use the endpoint that returns ALL results
      const res = await axios.post<SearchResponse>(
        "http://127.0.0.1:8000/search-universities-all",
        {
          query: searchQuery,
          limit: null, // Get all results, paginate on frontend
        }
      );

      setUniversities(res.data.universities || []);
      setAnalysis(res.data.analysis || "");
      setTotalFound(res.data.total_found || 0);

      if (res.data.universities?.length === 0) {
        setError("No universities found. Try different search terms or filters.");
      }
    } catch (err: any) {
      console.error("Error searching universities:", err);
      if (err.response) {
        setError(
          `Server error: ${err.response.status} - ${err.response.data?.detail || "Unknown error"}`
        );
      } else if (err.request) {
        setError("Cannot connect to backend. Make sure the server is running on port 8000");
      } else {
        setError("Error searching universities: " + err.message);
      }
      setUniversities([]);
      setTotalFound(0);
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    setDisplayLimit(prev => prev + 30);
  };

  const showAllResults = () => {
    setShowAll(true);
  };

  const showLessResults = () => {
    setShowAll(false);
    setDisplayLimit(20);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !loading) {
      searchUniversities();
    }
  };

  const clearFilters = () => {
    setFilters({
      degree: "both",
      language: "both",
      fees: "any",
      semester: "both",
      subject: "",
      location: "",
    });
  };

  const displayedUniversities = showAll
    ? universities
    : universities.slice(0, displayLimit);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gray-800/50 rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">🎓</span>
            <span className="text-sm text-gray-300">German Education Assistant</span>
            {groqStatus?.groq_configured && (
              <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full ml-2">
                🤖 GROQ AI Active
              </span>
            )}
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            University Agent 🎓
          </h1>
          <p className="text-gray-400 mt-3 text-lg">
            Find ALL universities in Germany with real DAAD data + AI filtering
          </p>
          <div className="flex justify-center gap-2 mt-4 text-sm text-gray-500">
            <span className="px-2 py-1 bg-gray-800/30 rounded">🇩🇪 {totalInDB.toLocaleString()}+ Programs</span>
            <span className="px-2 py-1 bg-gray-800/30 rounded">🌍 English/German</span>
            <span className="px-2 py-1 bg-gray-800/30 rounded">💻 CS/AI/Robotics</span>
            <span className="px-2 py-1 bg-gray-800/30 rounded">❄️ Summer/Winter</span>
            <span className="px-2 py-1 bg-gray-800/30 rounded">💰 Tuition-free options</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-3xl mx-auto mb-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="e.g., 'master in AI with no fees winter semester English in Berlin'"
                className="w-full p-4 rounded-lg bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                disabled={loading}
              />
              {loading && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-500"></div>
                </div>
              )}
            </div>
            <button
              onClick={() => searchUniversities()}
              disabled={loading || !query.trim()}
              className="bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02]"
            >
              {loading ? "Searching..." : "🔍 Search"}
            </button>
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="mt-3 text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1 mx-auto"
          >
            <span>⚙️</span>{" "}
            {showFilters ? "Hide Advanced Filters" : "Show Advanced Filters"}
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="max-w-3xl mx-auto mb-6 p-5 bg-gray-800/30 rounded-xl border border-gray-700">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs text-gray-400 block mb-1">🎓 Degree</label>
                <select
                  value={filters.degree}
                  onChange={(e) => setFilters({ ...filters, degree: e.target.value })}
                  className="w-full p-2 rounded bg-gray-800 border border-gray-700 text-white text-sm"
                >
                  <option value="both">Both</option>
                  <option value="bachelor">Bachelor</option>
                  <option value="master">Master</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">🌐 Language</label>
                <select
                  value={filters.language}
                  onChange={(e) => setFilters({ ...filters, language: e.target.value })}
                  className="w-full p-2 rounded bg-gray-800 border border-gray-700 text-white text-sm"
                >
                  <option value="both">Both</option>
                  <option value="english">English</option>
                  <option value="german">German</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">💰 Fees</label>
                <select
                  value={filters.fees}
                  onChange={(e) => setFilters({ ...filters, fees: e.target.value })}
                  className="w-full p-2 rounded bg-gray-800 border border-gray-700 text-white text-sm"
                >
                  <option value="any">Any</option>
                  <option value="free">Tuition Free Only</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">📅 Semester</label>
                <select
                  value={filters.semester}
                  onChange={(e) => setFilters({ ...filters, semester: e.target.value })}
                  className="w-full p-2 rounded bg-gray-800 border border-gray-700 text-white text-sm"
                >
                  <option value="both">Both</option>
                  <option value="winter">Winter</option>
                  <option value="summer">Summer</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">🔬 Subject</label>
                <input
                  type="text"
                  value={filters.subject}
                  onChange={(e) => setFilters({ ...filters, subject: e.target.value })}
                  placeholder="AI, Robotics, CS..."
                  className="w-full p-2 rounded bg-gray-800 border border-gray-700 text-white text-sm placeholder-gray-500"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">📍 Location</label>
                <input
                  type="text"
                  value={filters.location}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                  placeholder="Berlin, Munich..."
                  className="w-full p-2 rounded bg-gray-800 border border-gray-700 text-white text-sm placeholder-gray-500"
                />
              </div>
            </div>
            <div className="flex justify-end mt-4">
              <button
                onClick={clearFilters}
                className="text-xs text-gray-400 hover:text-white px-3 py-1 rounded transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
            <p className="text-red-400 text-sm text-center">{error}</p>
          </div>
        )}

        {/* AI Analysis */}
        {analysis && (
          <div className="max-w-4xl mx-auto mb-8 p-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/20">
            <h2 className="text-lg font-semibold text-purple-400 mb-3 flex items-center gap-2">
              <span>🤖</span> AI Advisor Analysis
            </h2>
            <div className="text-gray-300 leading-relaxed whitespace-pre-wrap">{analysis}</div>
          </div>
        )}

        {/* Results Header with Stats */}
        {universities.length > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
            <div>
              <h2 className="text-2xl font-semibold text-white">
                Found {totalFound.toLocaleString()} Programs
              </h2>
              <p className="text-sm text-gray-400 mt-1">
                {totalInDB > 0 &&
                  `Searching through ${totalInDB.toLocaleString()} total programs in Germany`}
              </p>
            </div>
            <div className="flex gap-3 flex-wrap">
              {!showAll && totalFound > displayLimit && (
                <button
                  onClick={showAllResults}
                  className="text-sm bg-purple-500/20 hover:bg-purple-500/30 px-4 py-2 rounded-lg transition-colors"
                >
                  Show All {totalFound.toLocaleString()} Results
                </button>
              )}
              {showAll && (
                <button
                  onClick={showLessResults}
                  className="text-sm bg-gray-600/50 hover:bg-gray-600/70 px-4 py-2 rounded-lg transition-colors"
                >
                  Show Less
                </button>
              )}
              <span className="text-sm text-gray-500 bg-gray-800/30 px-3 py-2 rounded-lg">
                Showing {displayedUniversities.length} of {totalFound.toLocaleString()}
              </span>
            </div>
          </div>
        )}

        {/* Results Grid */}
        {displayedUniversities.length > 0 && (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedUniversities.map((uni, i) => (
                <div
                  key={i}
                  className="group bg-gray-800/50 backdrop-blur-sm rounded-xl p-5 border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:transform hover:scale-[1.02]"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-lg text-purple-400 group-hover:text-purple-300 transition-colors line-clamp-2">
                      {uni.name || uni.university}
                    </h3>
                    <div className="flex gap-1 flex-shrink-0 ml-2">
                      {uni.tuition_free && (
                        <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-full whitespace-nowrap">
                          Free
                        </span>
                      )}
                      {uni.english_programs && (
                        <span className="text-xs px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full whitespace-nowrap">
                          EN
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-gray-400 mb-2 flex items-center gap-1">
                    <span>🏛️</span> {uni.university}
                  </p>

                  <p className="text-sm text-gray-400 mb-3 flex items-center gap-1">
                    <span>📍</span> {uni.location}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="text-xs px-2 py-1 bg-gray-700 rounded-full text-gray-300">
                      🎓 {uni.degree}
                    </span>
                    <span className="text-xs px-2 py-1 bg-gray-700 rounded-full text-gray-300">
                      🌐 {uni.language}
                    </span>
                    <span className="text-xs px-2 py-1 bg-gray-700 rounded-full text-gray-300">
                      📅 {uni.semester}
                    </span>
                    {uni.fees && uni.fees !== "N/A" && (
                      <span className="text-xs px-2 py-1 bg-gray-700 rounded-full text-gray-300">
                        💶 {uni.fees.length > 30 ? uni.fees.substring(0, 30) + "..." : uni.fees}
                      </span>
                    )}
                  </div>

                  {uni.description && (
                    <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                      {uni.description}
                    </p>
                  )}

                  {uni.apply_link && uni.apply_link !== "#" && (
                    <a
                      href={uni.apply_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-blue-400 text-sm hover:text-blue-300 transition-colors"
                    >
                      Apply Now →
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* Load More Button */}
            {!showAll && totalFound > displayLimit && (
              <div className="text-center mt-8">
                <button
                  onClick={loadMore}
                  className="bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-lg transition-colors"
                >
                  Load 30 More ({displayedUniversities.length} of {totalFound.toLocaleString()})
                </button>
              </div>
            )}
          </>
        )}

        {/* Empty State */}
        {!loading && !error && universities.length === 0 && query && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-gray-400">
              No universities found. Try different search terms or filters.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => {
                  const q = "master in artificial intelligence English";
                  const f: Filters = {
                    ...filters,
                    degree: "master",
                    language: "english",
                    subject: "AI",
                  };
                  setQuery(q);
                  setFilters(f);
                  searchUniversities(q, f);
                }}
                className="text-xs px-3 py-1 bg-gray-800 rounded-full hover:bg-gray-700"
              >
                🤖 AI Master Programs
              </button>
              <button
                onClick={() => {
                  const q = "robotics no fees";
                  const f: Filters = { ...filters, fees: "free", subject: "robotics" };
                  setQuery(q);
                  setFilters(f);
                  searchUniversities(q, f);
                }}
                className="text-xs px-3 py-1 bg-gray-800 rounded-full hover:bg-gray-700"
              >
                🤖 Robotics (Free)
              </button>
              <button
                onClick={() => {
                  const q = "data science bachelor English Berlin";
                  const f: Filters = {
                    ...filters,
                    degree: "bachelor",
                    language: "english",
                    location: "Berlin",
                  };
                  setQuery(q);
                  setFilters(f);
                  searchUniversities(q, f);
                }}
                className="text-xs px-3 py-1 bg-gray-800 rounded-full hover:bg-gray-700"
              >
                📊 Data Science Bachelor Berlin
              </button>
            </div>
          </div>
        )}

        {/* Initial State */}
        {!loading && !error && universities.length === 0 && !query && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎓</div>
            <p className="text-gray-400">Search for universities and programs in Germany</p>
            <p className="text-sm text-gray-500 mt-2">
              Get AI-powered recommendations from {totalInDB.toLocaleString()}+ real DAAD programs
            </p>
            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              <div className="bg-gray-800/30 rounded-lg p-4 max-w-md">
                <p className="text-sm text-gray-300 mb-2">💡 Example searches:</p>
                <ul className="text-xs text-gray-400 space-y-1 text-left">
                  <li>• "Master in Artificial Intelligence with no fees"</li>
                  <li>• "Bachelor Computer Science English taught in Berlin"</li>
                  <li>• "Robotics winter semester Munich"</li>
                  <li>• "Data Science programs both Bachelor and Master"</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}