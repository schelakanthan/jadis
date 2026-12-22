import { useState } from "react";
import axios from "axios";

// Extended Scholarship interface with all possible properties
interface Scholarship {
  name: string;
  description?: string;
  amount?: string;
  eligibility?: string;
  benefits?: string;
  duration?: string;
  deadline?: string;
  requirements?: string[];
  university?: string;
  reason?: string;  // For recommended scholarships
  chance?: string;  // For recommended scholarships
  website?: string; // For grants
}

interface ScholarshipResponse {
  analysis: string;
  scholarships: {
    daad_scholarships: Scholarship[];
    university_scholarships: Scholarship[];
    grants: Scholarship[];
    recommended: Scholarship[];
  };
  deadlines: { scholarship: string; deadline: string; duration: string; type: string }[];
  acceptance_chance?: {
    chance: string;
    percentage: string;
    score: number;
    improvement_tips: string[];
  };
  application_tips: {
    documents: string[];
    timeline: string[];
    success_tips: string[];
  };
}

export default function ScholarshipAgent() {
  const [query, setQuery] = useState("");
  const [nationality, setNationality] = useState("");
  const [degreeLevel, setDegreeLevel] = useState("");
  const [subject, setSubject] = useState("");
  const [university, setUniversity] = useState("");
  const [gpa, setGpa] = useState<number | null>(null);
  const [experienceYears, setExperienceYears] = useState<number | null>(null);
  const [languageLevel, setLanguageLevel] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<ScholarshipResponse | null>(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("scholarships");

  const degreeLevels = ["bachelor", "master", "phd"];
  const languageLevels = ["A1", "A2", "B1", "B2", "C1", "C2"];
  
  const universities = [
    "TU Berlin", "LMU Munich", "TUM Munich", "FU Berlin", 
    "University of Hamburg", "University of Cologne", "University of Frankfurt"
  ];

  const searchScholarships = async () => {
    if (!query && !subject && !university) {
      setError("Please enter what you're looking for or select a subject/university");
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await axios.post<ScholarshipResponse>("http://127.0.0.1:8000/scholarship-assist", {
        query: query || `scholarships for ${subject || degreeLevel || "international students"}`,
        nationality: nationality || null,
        degree_level: degreeLevel || null,
        subject: subject || null,
        university: university || null,
        gpa: gpa || null,
        experience_years: experienceYears || null,
        language_level: languageLevel || null
      });
      setData(res.data);
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.detail || "Failed to find scholarships");
    } finally {
      setLoading(false);
    }
  };

  const getChanceColor = (chance: string) => {
    switch(chance?.toLowerCase()) {
      case "high": return "bg-green-500/20 text-green-400";
      case "medium": return "bg-yellow-500/20 text-yellow-400";
      default: return "bg-red-500/20 text-red-400";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gray-800/50 rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">💸</span>
            <span className="text-sm text-gray-300">Find Funding for Your Studies</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
            Scholarship & Funding Agent 💸
          </h1>
          <p className="text-gray-400 mt-3 text-lg">
            DAAD scholarships • Grants • University funding • Student financial support
          </p>
          <div className="flex justify-center gap-2 mt-4">
            <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs">🇩🇪 DAAD</span>
            <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">🎓 University</span>
            <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs">💰 Grants</span>
          </div>
        </div>

        {/* Search Filters */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">What are you looking for?</label>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g., DAAD scholarship for computer science"
                  className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Your Nationality</label>
                <input
                  type="text"
                  value={nationality}
                  onChange={(e) => setNationality(e.target.value)}
                  placeholder="e.g., Indian, American, German"
                  className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Degree Level</label>
                <select
                  value={degreeLevel}
                  onChange={(e) => setDegreeLevel(e.target.value)}
                  className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                >
                  <option value="">Any</option>
                  {degreeLevels.map(d => (
                    <option key={d} value={d}>{d.toUpperCase()}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Subject/Field</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Computer Science, Engineering"
                  className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Target University</label>
                <select
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                >
                  <option value="">Any University</option>
                  {universities.map(u => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">GPA (German scale 1.0-4.0)</label>
                <input
                  type="number"
                  step="0.1"
                  value={gpa || ""}
                  onChange={(e) => setGpa(parseFloat(e.target.value))}
                  placeholder="e.g., 1.5"
                  className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Work Experience (years)</label>
                <input
                  type="number"
                  value={experienceYears || ""}
                  onChange={(e) => setExperienceYears(parseInt(e.target.value))}
                  placeholder="e.g., 2"
                  className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">German/English Level</label>
                <select
                  value={languageLevel}
                  onChange={(e) => setLanguageLevel(e.target.value)}
                  className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                >
                  <option value="">Select Level</option>
                  {languageLevels.map(l => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={searchScholarships}
              disabled={loading}
              className="w-full bg-gradient-to-r from-yellow-500 to-red-500 p-4 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 transition-all"
            >
              {loading ? "Searching Scholarships..." : "🔍 Find Scholarships & Funding"}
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
          <div className="space-y-6">
            {/* AI Analysis */}
            <div className="bg-gradient-to-r from-yellow-500/10 to-red-500/10 rounded-xl p-6 border border-yellow-500/20">
              <h2 className="text-xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
                <span>🤖</span> AI Scholarship Advisor
              </h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{data.analysis}</p>
            </div>

            {/* Tabs */}
            <div className="bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden">
              <div className="flex overflow-x-auto border-b border-gray-700">
                {[
                  { id: "scholarships", label: "🎓 Scholarships", icon: "🎓" },
                  { id: "daad", label: "🇩🇪 DAAD", icon: "🇩🇪" },
                  { id: "grants", label: "💰 Grants", icon: "💰" },
                  { id: "tips", label: "💡 Application Tips", icon: "💡" }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-6 py-3 font-medium transition-all ${
                      activeTab === tab.id
                        ? "bg-yellow-500/20 text-yellow-400 border-b-2 border-yellow-500"
                        : "text-gray-400 hover:text-gray-300"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {/* All Scholarships Tab */}
                {activeTab === "scholarships" && (
                  <div>
                    {/* Recommended Section */}
                    {data.scholarships.recommended && data.scholarships.recommended.length > 0 && (
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-green-400 mb-3">⭐ Recommended for You</h3>
                        <div className="grid md:grid-cols-2 gap-4">
                          {data.scholarships.recommended.map((rec, idx) => (
                            <div key={idx} className="p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                              <h4 className="font-semibold text-green-400">{rec.name}</h4>
                              <p className="text-sm text-gray-400 mt-1">{rec.reason || "Great opportunity for your profile"}</p>
                              <p className="text-sm text-yellow-400 mt-2">💰 {rec.amount || "Varies"}</p>
                              <p className="text-xs text-gray-500">🎯 Chance: {rec.chance || "Check requirements"}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* University Scholarships */}
                    {data.scholarships.university_scholarships && data.scholarships.university_scholarships.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold text-blue-400 mb-3">🏫 University Scholarships</h3>
                        <div className="space-y-4">
                          {data.scholarships.university_scholarships.map((scholar, idx) => (
                            <div key={idx} className="p-4 bg-gray-700/30 rounded-lg">
                              <div className="flex justify-between items-start mb-2">
                                <h4 className="font-semibold text-white">{scholar.name}</h4>
                                <span className="text-sm font-bold text-green-400">{scholar.amount || "Varies"}</span>
                              </div>
                              <p className="text-sm text-gray-400">🏛️ {scholar.university || "Various Universities"}</p>
                              <p className="text-sm text-gray-400">📋 {scholar.eligibility || "Check university website"}</p>
                              {scholar.deadline && (
                                <p className="text-xs text-red-400 mt-2">⏰ Deadline: {scholar.deadline}</p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* DAAD Tab */}
                {activeTab === "daad" && (
                  <div>
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      {data.scholarships.daad_scholarships.map((scholar, idx) => (
                        <div key={idx} className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                          <h4 className="font-semibold text-blue-400">{scholar.name}</h4>
                          <p className="text-sm text-gray-400 mt-2">{scholar.description || "DAAD scholarship opportunity"}</p>
                          <p className="text-sm text-yellow-400 mt-2">💰 {scholar.benefits || scholar.amount || "Contact DAAD"}</p>
                          <p className="text-sm text-gray-300">⏱️ {scholar.duration || "Varies"}</p>
                          <p className="text-xs text-red-400 mt-2">📅 {scholar.deadline || "Check DAAD website"}</p>
                          {scholar.requirements && scholar.requirements.length > 0 && (
                            <details className="mt-2">
                              <summary className="text-xs text-gray-500 cursor-pointer">Requirements</summary>
                              <ul className="text-xs text-gray-400 mt-1 list-disc list-inside">
                                {scholar.requirements.map((req, i) => (
                                  <li key={i}>{req}</li>
                                ))}
                              </ul>
                            </details>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Deadlines */}
                    {data.deadlines && data.deadlines.length > 0 && (
                      <div className="mt-4 p-4 bg-red-500/10 rounded-lg">
                        <h3 className="font-semibold text-red-400 mb-2">📅 Upcoming Deadlines</h3>
                        <div className="space-y-2">
                          {data.deadlines.map((deadline, idx) => (
                            <div key={idx} className="flex justify-between text-sm">
                              <span>{deadline.scholarship}</span>
                              <span className="text-red-400">{deadline.deadline}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Grants Tab */}
                {activeTab === "grants" && (
                  <div className="grid md:grid-cols-2 gap-4">
                    {data.scholarships.grants.map((grant, idx) => (
                      <div key={idx} className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
                        <h4 className="font-semibold text-purple-400">{grant.name}</h4>
                        <p className="text-sm text-gray-400 mt-2">{grant.description || "Grant opportunity"}</p>
                        <p className="text-sm text-yellow-400 mt-2">💰 {grant.amount || "Contact provider"}</p>
                        <p className="text-sm text-gray-300">✅ {grant.eligibility || "Check requirements"}</p>
                        <p className="text-xs text-red-400 mt-2">📅 {grant.deadline || "Rolling deadline"}</p>
                        {grant.website && (
                          <a href={grant.website} target="_blank" rel="noopener noreferrer" 
                             className="text-xs text-blue-400 mt-2 inline-block hover:text-blue-300">
                            Visit Website →
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Tips Tab */}
                {activeTab === "tips" && (
                  <div className="space-y-6">
                    {/* Acceptance Chance */}
                    {data.acceptance_chance && (
                      <div className="p-4 bg-yellow-500/10 rounded-lg">
                        <h3 className="font-semibold text-yellow-400 mb-3">📊 Your Acceptance Chance</h3>
                        <div className="flex items-center gap-4 mb-3">
                          <div className={`text-3xl font-bold px-4 py-2 rounded-lg ${getChanceColor(data.acceptance_chance.chance)}`}>
                            {data.acceptance_chance.percentage}
                          </div>
                          <div className="text-sm text-gray-300">Chance: {data.acceptance_chance.chance}</div>
                        </div>
                        {data.acceptance_chance.improvement_tips && data.acceptance_chance.improvement_tips.length > 0 && (
                          <div className="mt-3">
                            <p className="text-sm font-semibold text-gray-300 mb-2">💡 Improvement Tips:</p>
                            <ul className="list-disc list-inside text-sm text-gray-400">
                              {data.acceptance_chance.improvement_tips.map((tip, i) => (
                                <li key={i}>{tip}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Required Documents */}
                    {data.application_tips.documents && data.application_tips.documents.length > 0 && (
                      <div className="p-4 bg-blue-500/10 rounded-lg">
                        <h3 className="font-semibold text-blue-400 mb-3">📄 Required Documents</h3>
                        <ul className="grid md:grid-cols-2 gap-2 text-sm text-gray-300">
                          {data.application_tips.documents.map((doc, i) => (
                            <li key={i}>✓ {doc}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Timeline */}
                    {data.application_tips.timeline && data.application_tips.timeline.length > 0 && (
                      <div className="p-4 bg-green-500/10 rounded-lg">
                        <h3 className="font-semibold text-green-400 mb-3">⏰ Application Timeline</h3>
                        <ul className="space-y-2 text-sm text-gray-300">
                          {data.application_tips.timeline.map((step, i) => (
                            <li key={i}>📌 {step}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Success Tips */}
                    {data.application_tips.success_tips && data.application_tips.success_tips.length > 0 && (
                      <div className="p-4 bg-purple-500/10 rounded-lg">
                        <h3 className="font-semibold text-purple-400 mb-3">✨ Success Tips</h3>
                        <ul className="list-disc list-inside space-y-1 text-sm text-gray-300">
                          {data.application_tips.success_tips.map((tip, i) => (
                            <li key={i}>{tip}</li>
                          ))}
                        </ul>
                      </div>
                    )}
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
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mb-4"></div>
              <p className="text-gray-400">Searching for scholarships...</p>
            </div>
          </div>
        )}

        {/* Initial State */}
        {!loading && !error && !data && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">💸</div>
            <p className="text-gray-400 text-lg">Find scholarships and funding for your studies in Germany</p>
            <p className="text-sm text-gray-500 mt-2">
              Search DAAD scholarships, university funding, and grants
            </p>
            
            <div className="max-w-3xl mx-auto mt-8">
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div className="bg-gray-800/30 p-4 rounded-lg">
                  <div className="text-yellow-400 mb-2">🇩🇪 Popular DAAD Scholarships:</div>
                  <ul className="text-sm text-gray-400 space-y-2">
                    <li>• Study Scholarships for Graduates (€934/month)</li>
                    <li>• EPOS - Development-Related Courses (Full funding)</li>
                    <li>• Research Grants for Doctoral Programs (€1,200/month)</li>
                  </ul>
                </div>
                <div className="bg-gray-800/30 p-4 rounded-lg">
                  <div className="text-blue-400 mb-2">🎓 Other Funding Sources:</div>
                  <ul className="text-sm text-gray-400 space-y-2">
                    <li>• Deutschlandstipendium (€300/month)</li>
                    <li>• Political Party Foundations (€744/month)</li>
                    <li>• University-specific scholarships</li>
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