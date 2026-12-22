import { useState } from "react";
import axios from "axios";

interface Phrase {
  german: string;
  english: string;
  context: string;
}

interface TranslationResponse {
  original: string;
  translation: string;
  direction: string;
}

interface ScenarioResponse {
  title: string;
  description: string;
  dialogue_start: string;
  tasks: string[];
  vocabulary: string[];
}

interface LanguageResponse {
  query: string;
  context_type: string;
  phrases?: Record<string, Phrase[]>;
  translation?: string;
  scenario?: ScenarioResponse;
  learning_guide?: string;
}

export default function LanguageAgent() {
  const [query, setQuery] = useState("");
  const [contextType, setContextType] = useState("bureaucracy");
  const [translateText, setTranslateText] = useState("");
  const [translateDirection, setTranslateDirection] = useState("to_german");
  const [improveText, setImproveText] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<LanguageResponse | null>(null);
  const [translation, setTranslation] = useState<TranslationResponse | null>(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("phrases");

  const contextTypes = [
    { id: "bureaucracy", name: "🏛️ Bureaucracy", description: "Visas, registration, official offices" },
    { id: "job_interview", name: "💼 Job Interview", description: "Applications, interviews, contracts" },
    { id: "daily_life", name: "🏠 Daily Life", description: "Shopping, restaurants, doctors" }
  ];

  const letterTemplates = [
    { id: "visa_extension", name: "Visa Extension", icon: "🛂" },
    { id: "housing_application", name: "Housing Application", icon: "🏠" },
    { id: "university_application", name: "University Application", icon: "🎓" },
    { id: "work_contract_review", name: "Work Contract Review", icon: "💼" }
  ];

  const searchLanguageHelp = async () => {
    if (!query && activeTab === "phrases") {
      setError("Please enter what you need help with");
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await axios.post<LanguageResponse>("http://127.0.0.1:8000/language-assist", {
        query: query || `Help with ${contextType} German`,
        context_type: contextType
      });
      setData(res.data);
    } catch (err: any) {
      console.error(err);
      setError("Error getting language help. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleTranslate = async () => {
    if (!translateText) {
      setError("Please enter text to translate");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await axios.post<TranslationResponse>("http://127.0.0.1:8000/language/translate", {
        text: translateText,
        direction: translateDirection
      });
      setTranslation(res.data);
    } catch (err: any) {
      console.error(err);
      setError("Translation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gray-800/50 rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">🗣️</span>
            <span className="text-sm text-gray-300">Learn German for Real Life</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-green-400 to-yellow-400 bg-clip-text text-transparent">
            German Language Agent 🗣️
          </h1>
          <p className="text-gray-400 mt-3 text-lg">
            Practical German for bureaucracy, job interviews & everyday life
          </p>
        </div>

        {/* Tabs */}
        <div className="max-w-4xl mx-auto mb-6">
          <div className="flex gap-2 border-b border-gray-700">
            {[
              { id: "phrases", label: "📚 Phrases & Vocabulary", icon: "📚" },
              { id: "translate", label: "🔄 Translator", icon: "🔄" },
              { id: "improve", label: "✍️ Improve Writing", icon: "✍️" },
              { id: "templates", label: "📄 Letter Templates", icon: "📄" },
              { id: "practice", label: "🎭 Practice Scenarios", icon: "🎭" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-medium transition-all ${
                  activeTab === tab.id
                    ? "text-blue-400 border-b-2 border-blue-500"
                    : "text-gray-400 hover:text-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Phrases Tab */}
        {activeTab === "phrases" && (
          <div className="max-w-4xl mx-auto">
            {/* Context Selector */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
              {contextTypes.map((context) => (
                <button
                  key={context.id}
                  onClick={() => setContextType(context.id)}
                  className={`p-4 rounded-xl text-left transition-all ${
                    contextType === context.id
                      ? "bg-gradient-to-r from-blue-500 to-green-500 shadow-lg"
                      : "bg-gray-800/50 border border-gray-700 hover:bg-gray-700/50"
                  }`}
                >
                  <div className="text-xl mb-1">{context.name}</div>
                  <div className="text-xs opacity-80">{context.description}</div>
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="flex gap-3 mb-6">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`e.g., What to say at ${contextType === "bureaucracy" ? "Bürgeramt" : contextType === "job_interview" ? "job interview" : "the doctor"}`}
                className="flex-1 p-4 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500"
                onKeyPress={(e) => e.key === 'Enter' && searchLanguageHelp()}
              />
              <button
                onClick={searchLanguageHelp}
                disabled={loading}
                className="px-6 py-4 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
              >
                {loading ? "Loading..." : "Get Phrases"}
              </button>
            </div>

            {/* Results */}
            {data?.phrases && (
              <div className="space-y-4">
                {Object.entries(data.phrases).map(([category, phrases]) => (
                  <div key={category} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                    <h3 className="text-xl font-semibold text-blue-400 mb-4 capitalize">
                      {category.replace('_', ' ')}
                    </h3>
                    <div className="space-y-4">
                      {(phrases as Phrase[]).map((phrase, idx) => (
                        <div key={idx} className="p-4 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition">
                          <div className="flex justify-between items-start mb-2">
                            <p className="text-lg font-semibold text-white">{phrase.german}</p>
                            <button
                              onClick={() => copyToClipboard(phrase.german)}
                              className="text-xs text-gray-400 hover:text-white"
                            >
                              📋 Copy
                            </button>
                          </div>
                          <p className="text-gray-400 mb-2">{phrase.english}</p>
                          <p className="text-xs text-gray-500">💡 {phrase.context}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {data?.learning_guide && (
              <div className="mt-6 p-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/20">
                <h3 className="text-lg font-semibold text-purple-400 mb-3">📖 Learning Guide</h3>
                <p className="text-gray-300 whitespace-pre-wrap">{data.learning_guide}</p>
              </div>
            )}
          </div>
        )}

        {/* Translator Tab */}
        {activeTab === "translate" && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <div className="flex gap-3 mb-6">
                <button
                  onClick={() => setTranslateDirection("to_german")}
                  className={`flex-1 p-3 rounded-lg font-semibold transition ${
                    translateDirection === "to_german"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-700 text-gray-400 hover:bg-gray-600"
                  }`}
                >
                  English → German
                </button>
                <button
                  onClick={() => setTranslateDirection("to_english")}
                  className={`flex-1 p-3 rounded-lg font-semibold transition ${
                    translateDirection === "to_english"
                      ? "bg-green-500 text-white"
                      : "bg-gray-700 text-gray-400 hover:bg-gray-600"
                  }`}
                >
                  German → English
                </button>
              </div>

              <textarea
                value={translateText}
                onChange={(e) => setTranslateText(e.target.value)}
                placeholder={translateDirection === "to_german" 
                  ? "Enter English text to translate to German..."
                  : "Enter German text to translate to English..."}
                rows={5}
                className="w-full p-4 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-500 mb-4"
              />

              <button
                onClick={handleTranslate}
                disabled={loading || !translateText}
                className="w-full bg-gradient-to-r from-blue-500 to-green-500 p-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
              >
                {loading ? "Translating..." : "Translate"}
              </button>

              {translation && (
                <div className="mt-6 p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-green-400">Translation:</h4>
                    <button
                      onClick={() => copyToClipboard(translation.translation)}
                      className="text-xs text-gray-400 hover:text-white"
                    >
                      📋 Copy
                    </button>
                  </div>
                  <p className="text-gray-300">{translation.translation}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Improve Writing Tab */}
        {activeTab === "improve" && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <textarea
                value={improveText}
                onChange={(e) => setImproveText(e.target.value)}
                placeholder="Paste your German text here for grammar correction and improvement..."
                rows={6}
                className="w-full p-4 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-500 mb-4"
              />
              <button
                onClick={async () => {
                  if (!improveText) return;
                  setLoading(true);
                  try {
                    const res = await axios.post("http://127.0.0.1:8000/language/improve", {
                      text: improveText,
                      context: contextType
                    });
                    alert("Check console for improvement. Full feature coming soon!");
                    console.log("Improvement:", res.data);
                  } catch (err) {
                    setError("Failed to improve text");
                  } finally {
                    setLoading(false);
                  }
                }}
                disabled={loading || !improveText}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
              >
                {loading ? "Analyzing..." : "Improve My German"}
              </button>
              <p className="text-xs text-gray-500 mt-4">
                💡 Tip: This will check grammar, spelling, and suggest more natural/phrases
              </p>
            </div>
          </div>
        )}

        {/* Templates Tab */}
        {activeTab === "templates" && (
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              {letterTemplates.map((template) => (
                <button
                  key={template.id}
                  onClick={async () => {
                    setLoading(true);
                    try {
                      const res = await axios.get(`http://127.0.0.1:8000/language/letter-template/${template.id}`);
                      const templateText = res.data;
                      copyToClipboard(templateText);
                      setData({ ...res.data, template: templateText });
                    } catch (err) {
                      setError("Failed to load template");
                    } finally {
                      setLoading(false);
                    }
                  }}
                  className="p-4 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-blue-500 transition text-left"
                >
                  <div className="text-2xl mb-2">{template.icon}</div>
                  <div className="font-semibold">{template.name}</div>
                  <div className="text-xs text-gray-500">Click to copy template</div>
                </button>
              ))}
            </div>
            <div className="p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
              <h4 className="font-semibold text-yellow-400 mb-2">📝 How to use templates:</h4>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>• Click any template above to copy it to clipboard</li>
                <li>• Replace [BRACKETED TEXT] with your personal information</li>
                <li>• Review and adjust as needed for your specific situation</li>
                <li>• Consider having a native speaker review important documents</li>
              </ul>
            </div>
          </div>
        )}

        {/* Practice Tab */}
        {activeTab === "practice" && (
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {["buergeramt", "job_interview", "auslaenderbehoerde"].map((scenario) => (
                <button
                  key={scenario}
                  onClick={async () => {
                    setLoading(true);
                    try {
                      const res = await axios.get(`http://127.0.0.1:8000/language/practice/${scenario}`);
                      setData({ scenario: res.data } as any);
                    } catch (err) {
                      setError("Failed to load scenario");
                    } finally {
                      setLoading(false);
                    }
                  }}
                  className="p-4 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-green-500 transition"
                >
                  <div className="text-2xl mb-2">
                    {scenario === "buergeramt" ? "🏛️" : scenario === "job_interview" ? "💼" : "🛂"}
                  </div>
                  <div className="font-semibold capitalize">{scenario.replace('_', ' ')}</div>
                </button>
              ))}
            </div>

            {data?.scenario && (
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <h3 className="text-xl font-semibold text-green-400 mb-2">{data.scenario.title}</h3>
                <p className="text-gray-400 mb-4">{data.scenario.description}</p>
                
                <div className="mb-4 p-4 bg-blue-500/10 rounded-lg">
                  <p className="text-sm text-gray-400">🎭 Starting dialogue:</p>
                  <p className="text-white font-medium mt-1">{data.scenario.dialogue_start}</p>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-yellow-400 mb-2">✅ Your tasks:</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-300">
                    {data.scenario.tasks.map((task: string, idx: number) => (
                      <li key={idx}>{task}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-purple-400 mb-2">📖 Key vocabulary:</h4>
                  <div className="flex flex-wrap gap-2">
                    {data.scenario.vocabulary.map((word: string, idx: number) => (
                      <span key={idx} className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm">
                        {word}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="max-w-3xl mx-auto mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
            <p className="text-red-400 text-sm text-center">{error}</p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="text-gray-400 mt-4">Loading...</p>
          </div>
        )}
      </div>
    </div>
  );
}