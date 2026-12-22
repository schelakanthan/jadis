import { useState } from "react";
import axios from "axios";

interface FormData {
  name: string;
  email: string;
  message: string;
  formType: string;
}

interface UserProfile {
  fullName: string;
  dateOfBirth: string;
  nationality: string;
  address: string;
  phoneNumber: string;
}

interface FormResponse {
  filled_form?: string;
  missing_fields?: string[];
  required_documents?: string[];
  submission_steps?: string[];
  raw_response?: string;
}

export default function FormAgent() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
    formType: "contact"
  });
  
  const [userProfile, setUserProfile] = useState<UserProfile>({
    fullName: "",
    dateOfBirth: "",
    nationality: "",
    address: "",
    phoneNumber: ""
  });
  
  const [submitting, setSubmitting] = useState(false);
  const [response, setResponse] = useState<FormResponse | null>(null);
  const [detectedFormType, setDetectedFormType] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"form" | "profile">("form");

  // Detect form type from message
  const detectFormType = async () => {
    if (!formData.message.trim()) return;
    
    try {
      const res = await axios.post("http://127.0.0.1:8000/detect-form", {
        user_input: formData.message
      });
      setDetectedFormType(res.data.form_type);
      setFormData({...formData, formType: res.data.form_type});
    } catch (err) {
      console.error("Detection failed:", err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const res = await axios.post("http://127.0.0.1:8000/process-form", {
        form_data: formData,
        user_profile: userProfile,
        form_type: formData.formType
      });
      
      setResponse(res.data);
    } catch (err) {
      console.error(err);
      alert("Form agent backend not running. Please start the server.");
    }
    
    setSubmitting(false);
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", message: "", formType: "contact" });
    setUserProfile({
      fullName: "",
      dateOfBirth: "",
      nationality: "",
      address: "",
      phoneNumber: ""
    });
    setResponse(null);
    setDetectedFormType("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gray-800/50 rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">🇩🇪</span>
            <span className="text-sm text-gray-300">Germany Administrative Assistant</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
            Form Agent AI 📝
          </h1>
          <p className="text-gray-400 mt-3 text-lg">AI-powered German form filling & document assistance</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left Column - Forms */}
          <div className="space-y-6">
            {/* Tab Navigation */}
            <div className="bg-gray-800/30 rounded-xl p-1 flex gap-1">
              <button
                onClick={() => setActiveTab("form")}
                className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                  activeTab === "form" 
                    ? "bg-gradient-to-r from-yellow-500 to-red-500 text-white shadow-lg" 
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                📋 Form Details
              </button>
              <button
                onClick={() => setActiveTab("profile")}
                className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                  activeTab === "profile" 
                    ? "bg-gradient-to-r from-yellow-500 to-red-500 text-white shadow-lg" 
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                👤 User Profile
              </button>
            </div>

            {/* Form Content */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
              <form onSubmit={handleSubmit} className="space-y-4">
                {activeTab === "form" ? (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Form Type <span className="text-red-400">*</span>
                      </label>
                      <select
                        value={formData.formType}
                        onChange={(e) => setFormData({...formData, formType: e.target.value})}
                        className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      >
                        <option value="contact">Contact Form</option>
                        <option value="Anmeldung (City Registration in Germany)">🏠 Anmeldung - City Registration</option>
                        <option value="Barmer Health Insurance Registration">🏥 Barmer Health Insurance</option>
                        <option value="Fahrschule Enrollment">🚗 Fahrschule - Driving School</option>
                        <option value="German Bank Account Opening">🏦 Bank Account Opening</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Your Question/Request <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-yellow-500"
                        placeholder="Describe what you need help with... (e.g., 'I need to register my address in Berlin')"
                      />
                      <button
                        type="button"
                        onClick={detectFormType}
                        className="mt-2 text-sm text-yellow-400 hover:text-yellow-300 transition"
                      >
                        🔍 Auto-detect form type from message
                      </button>
                      {detectedFormType && (
                        <div className="mt-2 p-2 bg-green-500/10 rounded-lg border border-green-500/20">
                          <p className="text-xs text-green-400">✓ Detected: {detectedFormType}</p>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-yellow-500"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                      <input
                        type="text"
                        value={userProfile.fullName}
                        onChange={(e) => setUserProfile({...userProfile, fullName: e.target.value})}
                        className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-yellow-500"
                        placeholder="Max Mustermann"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Date of Birth</label>
                      <input
                        type="date"
                        value={userProfile.dateOfBirth}
                        onChange={(e) => setUserProfile({...userProfile, dateOfBirth: e.target.value})}
                        className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-yellow-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Nationality</label>
                      <input
                        type="text"
                        value={userProfile.nationality}
                        onChange={(e) => setUserProfile({...userProfile, nationality: e.target.value})}
                        className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-yellow-500"
                        placeholder="German / American / etc."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Address (in Germany)</label>
                      <input
                        type="text"
                        value={userProfile.address}
                        onChange={(e) => setUserProfile({...userProfile, address: e.target.value})}
                        className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-yellow-500"
                        placeholder="Street, City, Postal Code"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        value={userProfile.phoneNumber}
                        onChange={(e) => setUserProfile({...userProfile, phoneNumber: e.target.value})}
                        className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-yellow-500"
                        placeholder="+49 123 456789"
                      />
                    </div>
                  </>
                )}

                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-gradient-to-r from-yellow-500 to-red-500 p-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 transition-all transform hover:scale-[1.02]"
                  >
                    {submitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                        </svg>
                        Processing...
                      </span>
                    ) : (
                      "🚀 Process Form"
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 bg-gray-700 rounded-lg font-semibold hover:bg-gray-600 transition"
                  >
                    Reset
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right Column - Response */}
          <div className="space-y-6">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold text-yellow-400 mb-4 flex items-center gap-2">
                <span>🤖</span> AI Assistant Response
              </h2>
              
              {response ? (
                <div className="space-y-4 max-h-[600px] overflow-y-auto custom-scrollbar">
                  {response.filled_form && (
                    <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                      <h3 className="text-sm font-semibold text-green-400 mb-2">✓ Filled Form</h3>
                      <pre className="text-sm text-gray-300 whitespace-pre-wrap">{response.filled_form}</pre>
                    </div>
                  )}
                  
                  {response.missing_fields && response.missing_fields.length > 0 && (
                    <div className="p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                      <h3 className="text-sm font-semibold text-yellow-400 mb-2">⚠️ Missing Fields</h3>
                      <ul className="list-disc list-inside space-y-1">
                        {response.missing_fields.map((field, idx) => (
                          <li key={idx} className="text-sm text-gray-300">{field}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {response.required_documents && response.required_documents.length > 0 && (
                    <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                      <h3 className="text-sm font-semibold text-blue-400 mb-2">📄 Required Documents</h3>
                      <ul className="list-disc list-inside space-y-1">
                        {response.required_documents.map((doc, idx) => (
                          <li key={idx} className="text-sm text-gray-300">{doc}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {response.submission_steps && response.submission_steps.length > 0 && (
                    <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
                      <h3 className="text-sm font-semibold text-purple-400 mb-2">📝 Submission Steps</h3>
                      <ol className="list-decimal list-inside space-y-1">
                        {response.submission_steps.map((step, idx) => (
                          <li key={idx} className="text-sm text-gray-300">{step}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <div className="text-5xl mb-3">📋</div>
                  <p>Submit a form to see AI response</p>
                  <p className="text-sm mt-2">The AI will help fill forms, list documents, and provide step-by-step guidance</p>
                </div>
              )}
            </div>

            {/* Status Card */}
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <h3 className="text-sm font-semibold text-gray-300 mb-3">System Status</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Form Agent</span>
                  <span className="text-green-400">● Online</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>LLM Service</span>
                  <span className="text-green-400">● Ready</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Web Search</span>
                  <span className="text-green-400">● Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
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