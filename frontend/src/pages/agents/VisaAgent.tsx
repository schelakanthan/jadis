import { useState } from "react";
import axios from "axios";

interface Document {
  name: string;
  details: string;
  priority: string;
}

interface Checklist {
  required_documents: Document[];
  steps: { step: number; action: string; timeline: string }[];
  processing_time: string;
  validity: string;
  costs: Record<string, string>;
  requirements?: Record<string, string>;
  benefits?: string[];
}

interface CityRequirements {
  auslaenderbehorde: string;
  address: string;
  appointment_website: string;
  waiting_time: string;
  special_requirements: string[];
  opening_hours: string;
  phone: string;
  email: string;
  tips: string[];
}

interface Timeline {
  phase: string;
  date: string;
  duration_days: number;
  status: string;
}

interface VisaResponse {
  analysis: string;
  visa_type: string;
  checklist: Checklist;
  city_requirements: CityRequirements | null;
  extension_requirements: any | null;
  timeline: Timeline[];
}

export default function VisaAgent() {
  const [query, setQuery] = useState("");
  const [visaType, setVisaType] = useState("student");
  const [city, setCity] = useState("");
  const [nationality, setNationality] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<VisaResponse | null>(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("checklist");

  const visaTypes = [
    { id: "student", name: "Student Visa", icon: "🎓", color: "blue" },
    { id: "job_seeker", name: "Job Seeker Visa", icon: "💼", color: "green" },
    { id: "blue_card", name: "EU Blue Card", icon: "💳", color: "purple" },
    { id: "work", name: "Work Visa", icon: "⚙️", color: "orange" },
    { id: "freelance", name: "Freelance Visa", icon: "🎨", color: "pink" },
    { id: "family", name: "Family Reunion", icon: "👨‍👩‍👧", color: "red" },
    { id: "research", name: "Research Visa", icon: "🔬", color: "indigo" },
    { id: "language", name: "Language Visa", icon: "🗣️", color: "yellow" }
  ];

  const germanCities = [
    "Berlin", "Munich", "Hamburg", "Cologne", "Frankfurt", 
    "Stuttgart", "Düsseldorf", "Leipzig", "Dresden", "Hannover"
  ];

  const searchVisaInfo = async () => {
    if (!query && !visaType) {
      setError("Please enter your question or select a visa type");
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await axios.post<VisaResponse>("http://127.0.0.1:8000/visa-assist", {
        query: query || `How to get ${visaType} visa in Germany`,
        visa_type: visaType,
        city: city || null,
        nationality: nationality || null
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

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case "critical": return "bg-red-500/20 text-red-400";
      case "high": return "bg-orange-500/20 text-orange-400";
      case "medium": return "bg-yellow-500/20 text-yellow-400";
      default: return "bg-green-500/20 text-green-400";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gray-800/50 rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">🛂</span>
            <span className="text-sm text-gray-300">Premium Immigration Assistant</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-red-400 via-yellow-400 to-red-400 bg-clip-text text-transparent">
            Visa & Immigration Agent 🛂
          </h1>
          <p className="text-gray-400 mt-3 text-lg">
            Student visas, work permits, residency permits, and city-specific requirements
          </p>
          <div className="flex justify-center gap-2 mt-4">
            <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">🎓 Student Visa</span>
            <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs">💼 Job Seeker</span>
            <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs">💳 Blue Card</span>
            <span className="px-2 py-1 bg-orange-500/20 text-orange-400 rounded-full text-xs">🏠 Residency</span>
          </div>
        </div>

        {/* Visa Type Selector */}
        <div className="max-w-5xl mx-auto mb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2">
            {visaTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => {
                  setVisaType(type.id);
                  setQuery(`How to get ${type.name} in Germany`);
                }}
                className={`p-3 rounded-xl transition-all transform hover:scale-[1.02] ${
                  visaType === type.id
                    ? `bg-gradient-to-r from-${type.color}-500 to-${type.color}-600 shadow-lg`
                    : "bg-gray-800/50 border border-gray-700 hover:bg-gray-700/50"
                }`}
              >
                <div className="text-2xl mb-1">{type.icon}</div>
                <div className="text-xs font-semibold">{type.name}</div>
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
                placeholder="e.g., What documents do I need for student visa in Berlin? or How to extend my residency permit?"
                rows={3}
                className="w-full p-4 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              
              <div className="grid md:grid-cols-2 gap-4">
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
                  placeholder="Your Nationality (e.g., Indian, American)"
                  value={nationality}
                  onChange={(e) => setNationality(e.target.value)}
                  className="p-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-500"
                />
              </div>
              
              <button
                onClick={searchVisaInfo}
                disabled={loading}
                className="w-full bg-gradient-to-r from-red-500 to-yellow-500 p-4 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 transition-all"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Analyzing Visa Requirements...
                  </span>
                ) : (
                  "🔍 Get Visa Information"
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
            <div className="bg-gradient-to-r from-red-500/10 to-yellow-500/10 rounded-xl p-6 border border-red-500/20">
              <h2 className="text-xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
                <span>🤖</span> AI Immigration Advisor
              </h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{data.analysis}</p>
            </div>

            {/* Tabs */}
            <div className="bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden">
              <div className="flex overflow-x-auto border-b border-gray-700">
                {[
                  { id: "checklist", label: "📋 Checklist", icon: "📋" },
                  { id: "steps", label: "📝 Steps", icon: "📝" },
                  { id: "city", label: "🏙️ City Info", icon: "🏙️", show: data.city_requirements },
                  { id: "timeline", label: "⏰ Timeline", icon: "⏰" },
                  { id: "extension", label: "🔄 Extension", icon: "🔄", show: data.extension_requirements }
                ].map(tab => {
                  if (tab.show === false) return null;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-6 py-3 font-medium transition-all ${
                        activeTab === tab.id
                          ? "bg-red-500/20 text-red-400 border-b-2 border-red-500"
                          : "text-gray-400 hover:text-gray-300"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="p-6">
                {/* Checklist Tab */}
                {activeTab === "checklist" && data.checklist && (
                  <div>
                    <h3 className="text-lg font-semibold text-green-400 mb-4">Required Documents</h3>
                    <div className="space-y-3">
                      {data.checklist.required_documents?.map((doc, idx) => (
                        <div key={idx} className="p-4 bg-gray-700/30 rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold text-white">{doc.name}</h4>
                            <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(doc.priority)}`}>
                              {doc.priority.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-sm text-gray-400">{doc.details}</p>
                        </div>
                      ))}
                    </div>
                    
                    {data.checklist.costs && (
                      <div className="mt-6 p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                        <h3 className="text-sm font-semibold text-yellow-400 mb-2">💰 Estimated Costs</h3>
                        <div className="space-y-1">
                          {Object.entries(data.checklist.costs).map(([key, value]) => (
                            <p key={key} className="text-sm text-gray-300">
                              <span className="capitalize">{key.replace('_', ' ')}:</span> {value}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Steps Tab */}
                {activeTab === "steps" && data.checklist && (
                  <div>
                    <h3 className="text-lg font-semibold text-blue-400 mb-4">Step-by-Step Process</h3>
                    <div className="space-y-4">
                      {data.checklist.steps?.map((step) => (
                        <div key={step.step} className="flex gap-4 p-4 bg-gray-700/30 rounded-lg">
                          <div className="flex-shrink-0 w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center font-bold text-blue-400">
                            {step.step}
                          </div>
                          <div>
                            <p className="font-semibold text-white">{step.action}</p>
                            <p className="text-sm text-gray-400">⏰ {step.timeline}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* City Info Tab */}
                {activeTab === "city" && data.city_requirements && (
                  <div>
                    <h3 className="text-lg font-semibold text-purple-400 mb-4">
                      {data.city_requirements.auslaenderbehorde}
                    </h3>
                    
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div className="p-4 bg-gray-700/30 rounded-lg">
                        <p className="text-sm text-gray-400">📍 Address</p>
                        <p className="text-white">{data.city_requirements.address}</p>
                      </div>
                      <div className="p-4 bg-gray-700/30 rounded-lg">
                        <p className="text-sm text-gray-400">⏰ Waiting Time</p>
                        <p className="text-yellow-400 font-semibold">{data.city_requirements.waiting_time}</p>
                      </div>
                      <div className="p-4 bg-gray-700/30 rounded-lg">
                        <p className="text-sm text-gray-400">📞 Contact</p>
                        <p className="text-white">{data.city_requirements.phone}</p>
                        <p className="text-sm text-blue-400">{data.city_requirements.email}</p>
                      </div>
                      <div className="p-4 bg-gray-700/30 rounded-lg">
                        <p className="text-sm text-gray-400">🕒 Opening Hours</p>
                        <p className="text-white">{data.city_requirements.opening_hours}</p>
                      </div>
                    </div>
                    
                    <div className="mb-6 p-4 bg-red-500/10 rounded-lg border border-red-500/20">
                      <h4 className="font-semibold text-red-400 mb-2">⚠️ Special Requirements</h4>
                      <ul className="list-disc list-inside space-y-1">
                        {data.city_requirements.special_requirements?.map((req, idx) => (
                          <li key={idx} className="text-sm text-gray-300">{req}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                      <h4 className="font-semibold text-green-400 mb-2">💡 Pro Tips</h4>
                      <ul className="list-disc list-inside space-y-1">
                        {data.city_requirements.tips?.map((tip, idx) => (
                          <li key={idx} className="text-sm text-gray-300">{tip}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <a 
                      href={data.city_requirements.appointment_website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-4 px-4 py-2 bg-blue-500 rounded-lg text-white hover:bg-blue-600 transition"
                    >
                      Book Appointment →
                    </a>
                  </div>
                )}

                {/* Timeline Tab */}
                {activeTab === "timeline" && data.timeline && (
                  <div>
                    <h3 className="text-lg font-semibold text-orange-400 mb-4">Personalized Timeline</h3>
                    <div className="space-y-3">
                      {data.timeline.map((phase, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-3 bg-gray-700/30 rounded-lg">
                          <div className={`w-3 h-3 rounded-full ${
                            phase.status === 'completed' ? 'bg-green-500' :
                            phase.status === 'current' ? 'bg-yellow-500 animate-pulse' :
                            'bg-gray-500'
                          }`}></div>
                          <div className="flex-1">
                            <p className="font-semibold text-white">{phase.phase}</p>
                            <p className="text-sm text-gray-400">📅 {phase.date} • ⏱️ {phase.duration_days} days</p>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            phase.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                            phase.status === 'current' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-gray-500/20 text-gray-400'
                          }`}>
                            {phase.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Extension Tab */}
                {activeTab === "extension" && data.extension_requirements && (
                  <div>
                    <h3 className="text-lg font-semibold text-red-400 mb-4">Visa Extension Requirements</h3>
                    
                    <div className="space-y-4">
                      <div className="p-4 bg-yellow-500/10 rounded-lg">
                        <h4 className="font-semibold text-yellow-400 mb-2">Conditions</h4>
                        <ul className="list-disc list-inside space-y-1">
                          {data.extension_requirements.conditions?.map((cond: string, idx: number) => (
                            <li key={idx} className="text-sm text-gray-300">{cond}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="p-4 bg-blue-500/10 rounded-lg">
                        <h4 className="font-semibold text-blue-400 mb-2">Required Documents</h4>
                        <ul className="list-disc list-inside space-y-1">
                          {data.extension_requirements.required_documents?.map((doc: string, idx: number) => (
                            <li key={idx} className="text-sm text-gray-300">{doc}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="p-4 bg-red-500/10 rounded-lg">
                        <h4 className="font-semibold text-red-400 mb-2">Common Reasons for Rejection</h4>
                        <ul className="list-disc list-inside space-y-1">
                          {data.extension_requirements.common_reasons_for_rejection?.map((reason: string, idx: number) => (
                            <li key={idx} className="text-sm text-gray-300">{reason}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="p-4 bg-green-500/10 rounded-lg">
                        <p className="text-sm text-gray-300">
                          <span className="font-semibold text-green-400">Max Extension:</span> {data.extension_requirements.max_extension}
                        </p>
                        <p className="text-sm text-gray-300 mt-2">
                          <span className="font-semibold text-green-400">Processing Time:</span> {data.extension_requirements.processing_time}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Initial State */}
        {!loading && !error && !data && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🛂</div>
            <p className="text-gray-400 text-lg">Your complete visa and immigration assistant for Germany</p>
            <p className="text-sm text-gray-500 mt-2">
              Get personalized checklists, city-specific requirements, and step-by-step guidance
            </p>
            
            <div className="max-w-3xl mx-auto mt-8">
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div className="bg-gray-800/30 p-4 rounded-lg">
                  <div className="text-red-400 mb-2">🔥 Popular Questions:</div>
                  <ul className="text-sm text-gray-400 space-y-2">
                    <li>• "Student visa requirements for Berlin"</li>
                    <li>• "How to convert job seeker visa to work visa?"</li>
                    <li>• "EU Blue Card salary requirements 2024"</li>
                    <li>• "Documents needed for Anmeldung in Munich"</li>
                  </ul>
                </div>
                <div className="bg-gray-800/30 p-4 rounded-lg">
                  <div className="text-yellow-400 mb-2">✨ Premium Features:</div>
                  <ul className="text-sm text-gray-400 space-y-2">
                    <li>• ✓ City-specific requirements for 10+ cities</li>
                    <li>• ✓ Personalized visa timeline calculator</li>
                    <li>• ✓ Extension requirements & success rates</li>
                    <li>• ✓ AI-powered document checklist</li>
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