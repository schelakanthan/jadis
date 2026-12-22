import { useState } from "react";
import axios from "axios";

interface CVData {
  personal_info?: any;
  experience?: any[];
  education?: any[];
  skills?: string[];
  languages?: any[];
}

interface SkillGapResponse {
  must_have_skills: string[];
  nice_to_have_skills: string[];
  skills_gap: { present: string[]; missing: string[] };
  priority_actions: string[];
  estimated_timeline_months: number;
  alternative_roles: string[];
  german_salary_range: string;
}

interface CoverLetterResponse {
  subject: string;
  salutation: string;
  body: string;
  closing: string;
  full_letter: string;
  tips: string[];
}

interface CareerResponse {
  query: string;
  action_type: string;
  cv_rewrite?: any;
  cover_letter?: CoverLetterResponse;
  linkedin_optimization?: any;
  skill_gap_analysis?: SkillGapResponse;
  interview_prep?: any;
  general_advice?: string;
}

export default function CareerAgent() {
  const [activeTab, setActiveTab] = useState("cv");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<CareerResponse | null>(null);
  const [error, setError] = useState("");
  
  // CV Rewrite State
  const [targetRole, setTargetRole] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("mid");
  const [cvText, setCvText] = useState("");
  
  // Cover Letter State
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [requirements, setRequirements] = useState("");
  const [userSkills, setUserSkills] = useState("");
  const [experience, setExperience] = useState("");
  const [motivation, setMotivation] = useState("");
  
  // Skill Gap State
  const [skillTargetRole, setSkillTargetRole] = useState("");
  const [currentSkills, setCurrentSkills] = useState("");
  const [experienceYears, setExperienceYears] = useState(0);
  
  // Interview Prep State
  const [interviewRole, setInterviewRole] = useState("");
  const [interviewCompany, setInterviewCompany] = useState("");
  const [interviewExperience, setInterviewExperience] = useState("");

  const handleCVRewrite = async () => {
    if (!targetRole || !cvText) {
      setError("Please enter target role and paste your CV");
      return;
    }
    
    setLoading(true);
    setError("");
    
    try {
      const res = await axios.post("http://127.0.0.1:8000/career/cv-rewrite", {
        current_cv: { raw_text: cvText },
        target_role: targetRole,
        experience_level: experienceLevel
      });
      setData({ action_type: "cv_rewrite", cv_rewrite: res.data, query: "" });
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to rewrite CV");
    } finally {
      setLoading(false);
    }
  };
  
  const handleCoverLetter = async () => {
    if (!jobTitle || !company) {
      setError("Please enter job title and company name");
      return;
    }
    
    setLoading(true);
    setError("");
    
    try {
      const res = await axios.post("http://127.0.0.1:8000/career/cover-letter", {
        job_title: jobTitle,
        company: company,
        requirements: requirements.split(",").map(r => r.trim()),
        user_skills: userSkills.split(",").map(s => s.trim()),
        experience: experience,
        motivation: motivation
      });
      setData({ action_type: "cover_letter", cover_letter: res.data, query: "" });
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to generate cover letter");
    } finally {
      setLoading(false);
    }
  };
  
  const handleSkillGap = async () => {
    if (!skillTargetRole) {
      setError("Please enter target role");
      return;
    }
    
    setLoading(true);
    setError("");
    
    try {
      const res = await axios.post("http://127.0.0.1:8000/career/skill-gap", {
        target_role: skillTargetRole,
        current_skills: currentSkills.split(",").map(s => s.trim()),
        experience_years: experienceYears
      });
      setData({ action_type: "skill_gap", skill_gap_analysis: res.data, query: "" });
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to analyze skill gap");
    } finally {
      setLoading(false);
    }
  };
  
  const handleInterviewPrep = async () => {
    if (!interviewRole) {
      setError("Please enter the role you're interviewing for");
      return;
    }
    
    setLoading(true);
    setError("");
    
    try {
      const res = await axios.post("http://127.0.0.1:8000/career/interview-prep", {
        role: interviewRole,
        company: interviewCompany,
        experience: interviewExperience
      });
      setData({ action_type: "interview_prep", interview_prep: res.data, query: "" });
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to get interview prep");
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
            <span className="text-2xl">🧠</span>
            <span className="text-sm text-gray-300">AI-Powered Career Coach</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
            AI CV & Career Agent 🧠
          </h1>
          <p className="text-gray-400 mt-3 text-lg">
            CV rewriting for German standards • LinkedIn optimization • Cover letters • Skill gap analysis
          </p>
        </div>
        
        {/* Tabs */}
        <div className="max-w-5xl mx-auto mb-6">
          <div className="flex flex-wrap gap-2 border-b border-gray-700">
            {[
              { id: "cv", label: "📄 CV Rewrite", icon: "📄" },
              { id: "cover", label: "✉️ Cover Letter", icon: "✉️" },
              { id: "linkedin", label: "💼 LinkedIn", icon: "💼" },
              { id: "skills", label: "🎯 Skill Gap", icon: "🎯" },
              { id: "interview", label: "🎤 Interview Prep", icon: "🎤" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-medium transition-all ${
                  activeTab === tab.id
                    ? "text-purple-400 border-b-2 border-purple-500"
                    : "text-gray-400 hover:text-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        
        {/* CV Rewrite Tab */}
        {activeTab === "cv" && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 mb-6">
              <h2 className="text-xl font-semibold text-purple-400 mb-4">German CV Rewriter</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Target Role</label>
                  <input
                    type="text"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    placeholder="e.g., Data Scientist, Software Engineer, Product Manager"
                    className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Experience Level</label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                  >
                    <option value="entry">Entry Level (0-2 years)</option>
                    <option value="mid">Mid Level (3-6 years)</option>
                    <option value="senior">Senior Level (7+ years)</option>
                    <option value="lead">Lead/Manager (10+ years)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Your CV (paste content)</label>
                  <textarea
                    value={cvText}
                    onChange={(e) => setCvText(e.target.value)}
                    rows={10}
                    placeholder="Paste your current CV here. Include work experience, education, skills, languages..."
                    className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-500"
                  />
                </div>
                
                <button
                  onClick={handleCVRewrite}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
                >
                  {loading ? "Rewriting..." : "✨ Rewrite CV for Germany"}
                </button>
              </div>
            </div>
            
            {data?.cv_rewrite && (
              <div className="bg-green-500/10 rounded-xl p-6 border border-green-500/20">
                <h3 className="text-lg font-semibold text-green-400 mb-3">✅ CV Rewritten Successfully!</h3>
                <pre className="text-sm text-gray-300 whitespace-pre-wrap">{JSON.stringify(data.cv_rewrite, null, 2)}</pre>
              </div>
            )}
          </div>
        )}
        
        {/* Cover Letter Tab */}
        {activeTab === "cover" && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 mb-6">
              <h2 className="text-xl font-semibold text-pink-400 mb-4">Cover Letter Generator</h2>
              
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Job Title</label>
                    <input
                      type="text"
                      value={jobTitle}
                      onChange={(e) => setJobTitle(e.target.value)}
                      className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Company Name</label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Job Requirements (comma-separated)</label>
                  <input
                    type="text"
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Python, Machine Learning, Agile, German B2"
                    className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Your Skills (comma-separated)</label>
                  <input
                    type="text"
                    value={userSkills}
                    onChange={(e) => setUserSkills(e.target.value)}
                    placeholder="Python, SQL, Communication, Leadership"
                    className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Relevant Experience</label>
                  <textarea
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    rows={3}
                    placeholder="Briefly describe your most relevant experience for this role..."
                    className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Why this company? (Motivation)</label>
                  <textarea
                    value={motivation}
                    onChange={(e) => setMotivation(e.target.value)}
                    rows={2}
                    placeholder="Why do you want to work at this specific company?"
                    className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                  />
                </div>
                
                <button
                  onClick={handleCoverLetter}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 p-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
                >
                  {loading ? "Generating..." : "📝 Generate Cover Letter"}
                </button>
              </div>
            </div>
            
            {data?.cover_letter && (
              <div className="space-y-4">
                <div className="bg-green-500/10 rounded-xl p-6 border border-green-500/20">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-green-400">Your Cover Letter</h3>
                    <button
                      onClick={() => copyToClipboard(data.cover_letter?.full_letter || "")}
                      className="text-sm text-gray-400 hover:text-white"
                    >
                      📋 Copy All
                    </button>
                  </div>
                  <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono bg-gray-900/50 p-4 rounded-lg">
                    {data.cover_letter.full_letter}
                  </pre>
                </div>
                
                {data.cover_letter.tips && (
                  <div className="bg-blue-500/10 rounded-xl p-6 border border-blue-500/20">
                    <h3 className="text-lg font-semibold text-blue-400 mb-3">💡 Tips for German Cover Letters</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-300">
                      {data.cover_letter.tips.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        
        {/* Skill Gap Tab */}
        {activeTab === "skills" && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 mb-6">
              <h2 className="text-xl font-semibold text-yellow-400 mb-4">Skill Gap Analysis</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Target Role</label>
                  <input
                    type="text"
                    value={skillTargetRole}
                    onChange={(e) => setSkillTargetRole(e.target.value)}
                    placeholder="e.g., Senior Data Scientist, DevOps Engineer"
                    className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Your Current Skills (comma-separated)</label>
                  <input
                    type="text"
                    value={currentSkills}
                    onChange={(e) => setCurrentSkills(e.target.value)}
                    placeholder="Python, SQL, AWS, Project Management, German A2"
                    className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Years of Experience</label>
                  <input
                    type="number"
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(parseInt(e.target.value))}
                    placeholder="5"
                    className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                  />
                </div>
                
                <button
                  onClick={handleSkillGap}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 p-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
                >
                  {loading ? "Analyzing..." : "🎯 Analyze Skill Gap"}
                </button>
              </div>
            </div>
            
            {data?.skill_gap_analysis && (
              <div className="space-y-4">
                <div className="bg-green-500/10 rounded-xl p-6 border border-green-500/20">
                  <h3 className="text-lg font-semibold text-green-400 mb-3">✅ Skills You Have</h3>
                  <div className="flex flex-wrap gap-2">
                    {data.skill_gap_analysis.skills_gap.present.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="bg-red-500/10 rounded-xl p-6 border border-red-500/20">
                  <h3 className="text-lg font-semibold text-red-400 mb-3">❌ Missing Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {data.skill_gap_analysis.skills_gap.missing.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="bg-blue-500/10 rounded-xl p-6 border border-blue-500/20">
                  <h3 className="text-lg font-semibold text-blue-400 mb-3">🎯 Priority Actions</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-300">
                    {data.skill_gap_analysis.priority_actions.map((action, idx) => (
                      <li key={idx}>{action}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-purple-500/10 rounded-xl p-4 border border-purple-500/20">
                    <h4 className="font-semibold text-purple-400 mb-2">⏱️ Estimated Timeline</h4>
                    <p className="text-2xl font-bold text-purple-400">{data.skill_gap_analysis.estimated_timeline_months} months</p>
                  </div>
                  <div className="bg-orange-500/10 rounded-xl p-4 border border-orange-500/20">
                    <h4 className="font-semibold text-orange-400 mb-2">💰 Expected Salary (Germany)</h4>
                    <p className="text-2xl font-bold text-orange-400">{data.skill_gap_analysis.german_salary_range}</p>
                  </div>
                </div>
                
                <div className="bg-gray-700/30 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-300 mb-2">🔄 Alternative Roles to Consider</h4>
                  <div className="flex flex-wrap gap-2">
                    {data.skill_gap_analysis.alternative_roles.map((role, idx) => (
                      <span key={idx} className="px-3 py-1 bg-gray-600 rounded-full text-sm">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Interview Prep Tab */}
        {activeTab === "interview" && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 mb-6">
              <h2 className="text-xl font-semibold text-blue-400 mb-4">Interview Preparation</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Role</label>
                  <input
                    type="text"
                    value={interviewRole}
                    onChange={(e) => setInterviewRole(e.target.value)}
                    placeholder="e.g., Software Engineer, Product Manager"
                    className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Company (Optional)</label>
                  <input
                    type="text"
                    value={interviewCompany}
                    onChange={(e) => setInterviewCompany(e.target.value)}
                    placeholder="Company name"
                    className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Your Experience Summary</label>
                  <textarea
                    value={interviewExperience}
                    onChange={(e) => setInterviewExperience(e.target.value)}
                    rows={3}
                    placeholder="Briefly describe your background and key achievements..."
                    className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                  />
                </div>
                
                <button
                  onClick={handleInterviewPrep}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 p-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
                >
                  {loading ? "Preparing..." : "🎤 Get Interview Preparation"}
                </button>
              </div>
            </div>
          </div>
        )}
        
        {/* Error Message */}
        {error && (
          <div className="max-w-3xl mx-auto mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
            <p className="text-red-400 text-sm text-center">{error}</p>
          </div>
        )}
        
        {/* German CV Standards Info */}
        <div className="max-w-4xl mx-auto mt-8 p-4 bg-gray-800/30 rounded-lg">
          <h4 className="font-semibold text-gray-300 mb-2">🇩🇪 German CV Standards</h4>
          <div className="text-sm text-gray-400 space-y-1">
            <p>• Professional photo recommended (not required but common)</p>
            <p>• Include personal data: birthday, nationality, address</p>
            <p>• Keep to 1-2 pages maximum</p>
            <p>• Use reverse chronological order</p>
            <p>• Language skills with CEFR levels (A1-C2)</p>
            <p>• PDF format only, no Word documents</p>
          </div>
        </div>
      </div>
    </div>
  );
}