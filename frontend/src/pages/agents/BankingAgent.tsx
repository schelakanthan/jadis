import { useState, useEffect } from "react";
import axios from "axios";

interface BankingResult {
  type: string;
  name?: string;
  description?: string;
  fees?: string;
  features?: string[];
  setup_time?: string;
  link?: string;
  is_digital?: boolean;
  has_english?: boolean;
  provider?: string;
  required_amount?: string;
  setup_fee?: string;
  monthly_fee?: string;
  processing_time?: string;
  title?: string;
  summary?: string;
}

interface BankingResponse {
  analysis: string;
  results: BankingResult[];
  intent: string;
  recommendations: any;
}

export default function BankingAgent() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<BankingResponse | null>(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("bank_account");
  const [userProfile, setUserProfile] = useState({
    is_student: true,
    nationality: "Non-EU",
    has_anmeldung: false
  });

  const bankingTopics = [
    { id: "bank_account", label: "🏦 Bank Account", icon: "🏦", description: "N26, Deutsche Bank, Revolut" },
    { id: "sperrkonto", label: "🔒 Blocked Account", icon: "🔒", description: "Student visa requirement" },
    { id: "iban", label: "🌍 IBAN Guide", icon: "🌍", description: "International bank numbers" },
    { id: "tax_id", label: "📄 Tax ID", icon: "📄", description: "Steueridentifikationsnummer" }
  ];

  const exampleQueries = {
    bank_account: "How to open N26 account in Germany?",
    sperrkonto: "How do I set up a blocked account for student visa?",
    iban: "What is my IBAN and how do I find it?",
    tax_id: "How do I get my German tax ID?"
  };

  const searchBanking = async () => {
    if (!query.trim()) {
      setError("Please enter your question");
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await axios.post<BankingResponse>("http://127.0.0.1:8000/banking-assist", {
        query: query,
        user_profile: userProfile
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

  const handleTopicClick = (topicId: string) => {
    setActiveTab(topicId);
    setQuery(exampleQueries[topicId as keyof typeof exampleQueries]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      searchBanking();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gray-800/50 rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">💰</span>
            <span className="text-sm text-gray-300">German Financial Assistant</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
            Banking & Finance Agent 💳
          </h1>
          <p className="text-gray-400 mt-3 text-lg">
            Bank accounts, blocked accounts (Sperrkonto), IBAN, Tax ID & more
          </p>
        </div>

        {/* Banking Topics */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {bankingTopics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => handleTopicClick(topic.id)}
                className={`p-4 rounded-xl transition-all transform hover:scale-[1.02] ${
                  activeTab === topic.id
                    ? "bg-gradient-to-r from-yellow-500 to-red-500 shadow-lg"
                    : "bg-gray-800/50 border border-gray-700 hover:bg-gray-700/50"
                }`}
              >
                <div className="text-2xl mb-2">{topic.icon}</div>
                <div className="font-semibold text-sm">{topic.label}</div>
                <div className="text-xs text-gray-400 mt-1">{topic.description}</div>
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
                onKeyPress={handleKeyPress}
                placeholder={`e.g., ${exampleQueries[activeTab as keyof typeof exampleQueries]}`}
                className="w-full p-4 rounded-lg bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                disabled={loading}
              />
              {loading && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-yellow-500"></div>
                </div>
              )}
            </div>
            <button
              onClick={searchBanking}
              disabled={loading || !query.trim()}
              className="bg-gradient-to-r from-yellow-500 to-red-500 px-8 py-4 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02]"
            >
              {loading ? 'Analyzing...' : '🔍 Get Financial Advice'}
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
              <h2 className="text-xl font-semibold text-yellow-400 mb-4 flex items-center gap-2">
                <span>🤖</span> AI Financial Advisor
              </h2>
              <div className="prose prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-sm text-gray-300 font-sans leading-relaxed">
                  {data.analysis}
                </pre>
              </div>
            </div>

            {/* Results Column */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold text-orange-400 mb-4 flex items-center gap-2">
                <span>📋</span> Key Information
              </h2>
              
              {/* Recommendations */}
              {data.recommendations && (
                <div className="space-y-4">
                  {/* Best For Section */}
                  {data.recommendations.best_for_students && (
                    <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                      <h3 className="text-sm font-semibold text-green-400 mb-2">🎓 Best for Students</h3>
                      <p className="text-sm text-gray-300">{data.recommendations.best_for_students}</p>
                    </div>
                  )}
                  
                  {data.recommendations.best_for_expats && (
                    <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                      <h3 className="text-sm font-semibold text-blue-400 mb-2">🌍 Best for Expats</h3>
                      <p className="text-sm text-gray-300">{data.recommendations.best_for_expats}</p>
                    </div>
                  )}
                  
                  {/* Setup Steps */}
                  {data.recommendations.setup_steps && (
                    <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
                      <h3 className="text-sm font-semibold text-purple-400 mb-2">📝 Setup Steps</h3>
                      <ol className="list-decimal list-inside space-y-1">
                        {data.recommendations.setup_steps.map((step: string, idx: number) => (
                          <li key={idx} className="text-sm text-gray-300">{step}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                  
                  {/* Required Documents */}
                  {data.recommendations.required_documents && (
                    <div className="p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                      <h3 className="text-sm font-semibold text-yellow-400 mb-2">📄 Required Documents</h3>
                      <ul className="list-disc list-inside space-y-1">
                        {data.recommendations.required_documents.map((doc: string, idx: number) => (
                          <li key={idx} className="text-sm text-gray-300">{doc}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {/* IBAN Structure */}
                  {data.recommendations.structure && (
                    <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                      <h3 className="text-sm font-semibold text-blue-400 mb-2">🏦 IBAN Structure</h3>
                      <p className="text-sm text-gray-300 font-mono mb-2">{data.recommendations.structure}</p>
                      {data.recommendations.components && (
                        <div className="text-xs text-gray-400 space-y-1">
                          {Object.entries(data.recommendations.components).map(([key, value]) => (
                            <p key={key}>• {key}: {value as string}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                  
                  {/* Important Notes */}
                  {data.recommendations.important_notes && (
                    <div className="p-4 bg-red-500/10 rounded-lg border border-red-500/20">
                      <h3 className="text-sm font-semibold text-red-400 mb-2">⚠️ Important Notes</h3>
                      <ul className="list-disc list-inside space-y-1">
                        {data.recommendations.important_notes.map((note: string, idx: number) => (
                          <li key={idx} className="text-sm text-gray-300">{note}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
              
              {/* Search Results */}
              {data.results && data.results.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-gray-400 mb-3">Related Resources</h3>
                  <div className="space-y-3">
                    {data.results.map((result, idx) => (
                      <div key={idx} className="p-3 bg-gray-700/30 rounded-lg">
                        {result.name && (
                          <h4 className="font-semibold text-yellow-400 mb-1">{result.name}</h4>
                        )}
                        {result.description && (
                          <p className="text-xs text-gray-400 mb-2">{result.description}</p>
                        )}
                        {result.fees && (
                          <p className="text-xs text-green-400">💰 {result.fees}</p>
                        )}
                        {result.features && result.features.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {result.features.map((feature, fIdx) => (
                              <span key={fIdx} className="text-xs px-2 py-0.5 bg-gray-600 rounded-full">
                                {feature}
                              </span>
                            ))}
                          </div>
                        )}
                        {result.link && (
                          <a href={result.link} target="_blank" rel="noopener noreferrer" 
                             className="text-xs text-blue-400 hover:text-blue-300 mt-2 inline-block">
                            Learn more →
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mb-4"></div>
              <p className="text-gray-400">Getting financial advice...</p>
            </div>
          </div>
        )}

        {/* Initial State */}
        {!loading && !error && !data && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">💰</div>
            <p className="text-gray-400 text-lg">Get expert financial advice for Germany</p>
            <p className="text-sm text-gray-500 mt-2">
              Choose a topic above or ask your specific question
            </p>
            <div className="mt-8 max-w-2xl mx-auto">
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div className="bg-gray-800/30 p-4 rounded-lg">
                  <div className="text-yellow-400 mb-2">🏦 Popular Questions:</div>
                  <ul className="text-sm text-gray-400 space-y-2">
                    <li>• "Which bank is best for students?"</li>
                    <li>• "How to open N26 account without Anmeldung?"</li>
                    <li>• "Compare Deutsche Bank vs Revolut"</li>
                  </ul>
                </div>
                <div className="bg-gray-800/30 p-4 rounded-lg">
                  <div className="text-orange-400 mb-2">🔒 Sperrkonto Questions:</div>
                  <ul className="text-sm text-gray-400 space-y-2">
                    <li>• "How much money for blocked account?"</li>
                    <li>• "Expatrio vs Fintiba comparison"</li>
                    <li>• "How to get money from blocked account?"</li>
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