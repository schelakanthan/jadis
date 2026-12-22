import { useState } from "react";
import axios from "axios";

interface Job {
  title: string;
  company: string;
  location: string;
  job_type: string;
  description: string;
  link: string;
  is_werkstudent: boolean;
  is_internship: boolean;
  is_ai_role: boolean;
}

interface JobResponse {
  analysis: string;
  jobs: Job[];
  raw_jobs: any[];
}

export default function JobAgent() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<JobResponse | null>(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<string>("all");

  const searchJobs = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await axios.post<JobResponse>("http://127.0.0.1:8000/find-jobs", {
        query: query,
      });
      setData(res.data);
    } catch (err: any) {
      console.error(err);
      if (err.response) {
        setError(`Server error: ${err.response.status} - ${err.response.data?.detail || "Unknown error"}`);
      } else if (err.request) {
        setError("Cannot connect to backend. Make sure the server is running on port 8000");
      } else {
        setError("Error searching jobs: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      searchJobs();
    }
  };

  const getFilteredJobs = () => {
    if (!data?.jobs) return [];
    
    switch(filter) {
      case "werkstudent":
        return data.jobs.filter(job => job.is_werkstudent);
      case "internship":
        return data.jobs.filter(job => job.is_internship);
      case "ai":
        return data.jobs.filter(job => job.is_ai_role);
      default:
        return data.jobs;
    }
  };

  const getJobTypeBadgeColor = (jobType: string) => {
    switch(jobType) {
      case "Werkstudent":
        return "bg-green-500/20 text-green-400";
      case "Internship":
        return "bg-yellow-500/20 text-yellow-400";
      case "Part-time":
        return "bg-blue-500/20 text-blue-400";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  const filteredJobs = getFilteredJobs();
  const filterCounts = {
    all: data?.jobs?.length || 0,
    werkstudent: data?.jobs?.filter(j => j.is_werkstudent).length || 0,
    internship: data?.jobs?.filter(j => j.is_internship).length || 0,
    ai: data?.jobs?.filter(j => j.is_ai_role).length || 0
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gray-800/50 rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">💼</span>
            <span className="text-sm text-gray-300">German Job Assistant</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            AI Job Agent 🇩🇪
          </h1>
          <p className="text-gray-400 mt-3 text-lg">
            Find Werkstudent, Internship & Tech Jobs in Germany
          </p>
          <div className="flex justify-center gap-2 mt-4 text-sm text-gray-500">
            <span className="px-2 py-1 bg-gray-800/30 rounded">💼 Full-time</span>
            <span className="px-2 py-1 bg-gray-800/30 rounded">🎓 Werkstudent</span>
            <span className="px-2 py-1 bg-gray-800/30 rounded">📚 Internship</span>
            <span className="px-2 py-1 bg-gray-800/30 rounded">🤖 AI/ML Roles</span>
          </div>
        </div>

        {/* Search Box */}
        <div className="max-w-3xl mx-auto mb-8">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Search for jobs... e.g., 'software engineer Berlin' or 'data scientist Munich'"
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
              onClick={searchJobs}
              disabled={loading || !query.trim()}
              className="bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02]"
            >
              {loading ? 'Searching...' : '🔍 Find Jobs'}
            </button>
          </div>
          
          {/* Search Suggestions */}
          <div className="flex flex-wrap gap-2 mt-4 justify-center">
            {[
              "Software Engineer Berlin",
              "Data Scientist Munich",
              "Werkstudent IT",
              "AI Engineer",
              "Product Manager Hamburg"
            ].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => {
                  setQuery(suggestion);
                  setTimeout(() => searchJobs(), 100);
                }}
                className="text-xs px-3 py-1 bg-gray-800/30 rounded-full hover:bg-gray-700/50 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
            <p className="text-red-400 text-sm text-center">{error}</p>
          </div>
        )}

        {/* Results */}
        {data && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* AI Analysis Column */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
                <span>🤖</span> AI Career Advisor Analysis
              </h2>
              <div className="prose prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-sm text-gray-300 font-sans leading-relaxed">
                  {data.analysis}
                </pre>
              </div>
              
              {/* Quick Tips */}
              <div className="mt-6 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                <h3 className="text-sm font-semibold text-blue-400 mb-2">💡 Application Tips for Germany</h3>
                <ul className="text-xs text-gray-400 space-y-1">
                  <li>• Include a German-style Lebenslauf (CV with photo)</li>
                  <li>• Write a tailored Anschreiben (cover letter)</li>
                  <li>• Mention your visa status and German level</li>
                  <li>• Highlight relevant work experience</li>
                </ul>
              </div>
            </div>

            {/* Job Listings Column */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-yellow-400 flex items-center gap-2">
                  <span>📋</span> Job Listings
                </h2>
                <span className="text-sm text-gray-400">{filteredJobs.length} jobs found</span>
              </div>
              
              {/* Filters */}
              <div className="flex gap-2 mb-4 flex-wrap">
                <button
                  onClick={() => setFilter("all")}
                  className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                    filter === "all" 
                      ? "bg-blue-500 text-white" 
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  All ({filterCounts.all})
                </button>
                <button
                  onClick={() => setFilter("werkstudent")}
                  className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                    filter === "werkstudent" 
                      ? "bg-green-500 text-white" 
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  🎓 Werkstudent ({filterCounts.werkstudent})
                </button>
                <button
                  onClick={() => setFilter("internship")}
                  className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                    filter === "internship" 
                      ? "bg-yellow-500 text-white" 
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  📚 Internship ({filterCounts.internship})
                </button>
                <button
                  onClick={() => setFilter("ai")}
                  className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                    filter === "ai" 
                      ? "bg-purple-500 text-white" 
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  🤖 AI/ML ({filterCounts.ai})
                </button>
              </div>
              
              {/* Job Cards */}
              <div className="space-y-3 max-h-[600px] overflow-y-auto custom-scrollbar">
                {filteredJobs.map((job, i) => (
                  <div 
                    key={i} 
                    className="p-4 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-all cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <a 
                        href={job.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-400 font-semibold hover:text-blue-300 flex-1"
                      >
                        {job.title}
                      </a>
                      <span className={`text-xs px-2 py-1 rounded-full ml-2 ${getJobTypeBadgeColor(job.job_type)}`}>
                        {job.job_type}
                      </span>
                    </div>
                    
                    <p className="text-sm text-gray-400 mb-2">
                      {job.company} • {job.location}
                    </p>
                    
                    <p className="text-xs text-gray-500 mb-3 line-clamp-2">
                      {job.description}
                    </p>
                    
                    <div className="flex gap-2">
                      {job.is_werkstudent && (
                        <span className="text-xs px-2 py-0.5 bg-green-500/20 text-green-400 rounded-full">
                          Werkstudent
                        </span>
                      )}
                      {job.is_internship && (
                        <span className="text-xs px-2 py-0.5 bg-yellow-500/20 text-yellow-400 rounded-full">
                          Internship
                        </span>
                      )}
                      {job.is_ai_role && (
                        <span className="text-xs px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded-full">
                          AI/ML Role
                        </span>
                      )}
                    </div>
                    
                    <a 
                      href={job.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block mt-3 text-xs text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      Apply Now →
                    </a>
                  </div>
                ))}
                
                {filteredJobs.length === 0 && (
                  <div className="text-center py-8 text-gray-400">
                    <p>No jobs found for this filter</p>
                    <p className="text-sm mt-2">Try changing your filter or search query</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-gray-400">AI is analyzing job listings...</p>
            </div>
          </div>
        )}

        {/* Initial State */}
        {!loading && !error && !data && !query && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">💼</div>
            <p className="text-gray-400">Search for jobs in Germany</p>
            <p className="text-sm text-gray-500 mt-2">
              Get AI-powered job recommendations, application tips, and find Werkstudent roles
            </p>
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