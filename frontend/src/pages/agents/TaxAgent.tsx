import { useState } from "react";
import axios from "axios";

interface SalaryCalculation {
  gross_annual: number;
  gross_monthly: number;
  net_annual: number;
  net_monthly: number;
  total_deductions: number;
  deductions_breakdown: {
    income_tax: number;
    solidarity_surcharge: number;
    church_tax: number;
    pension_insurance: number;
    health_insurance: number;
    unemployment_insurance: number;
    care_insurance: number;
  };
  tax_class: string;
  tax_class_name: string;
  effective_tax_rate: number;
}

interface TaxClassComparison {
  gross_annual: number;
  comparison: Record<string, { name: string; net_monthly: number; net_annual: number; effective_rate: number }>;
  best_class: string;
  best_class_name: string;
  potential_savings: number;
}

interface FreelancerCalculation {
  annual_income: number;
  expenses: number;
  profit: number;
  income_tax: number;
  health_insurance: number;
  total_tax: number;
  net_income: number;
  monthly_take_home: number;
  effective_tax_rate: number;
  recommendation: string;
}

export default function TaxAgent() {
  const [activeTab, setActiveTab] = useState("salary");
  const [loading, setLoading] = useState(false);
  const [salaryResult, setSalaryResult] = useState<SalaryCalculation | null>(null);
  const [comparisonResult, setComparisonResult] = useState<TaxClassComparison | null>(null);
  const [freelancerResult, setFreelancerResult] = useState<FreelancerCalculation | null>(null);
  const [error, setError] = useState("");
  
  // Salary Calculator State
  const [grossSalary, setGrossSalary] = useState<number>(50000);
  const [taxClass, setTaxClass] = useState("1");
  const [state, setState] = useState("Berlin");
  const [churchTax, setChurchTax] = useState(false);
  const [hasChildren, setHasChildren] = useState(false);
  
  // Freelancer State
  const [annualIncome, setAnnualIncome] = useState<number>(60000);
  const [expenses, setExpenses] = useState<number>(10000);
  const [hasVat, setHasVat] = useState(false);
  
  // Job Agent Integration
  const [jobSalary, setJobSalary] = useState<number | null>(null);

  const handleSalaryCalculation = async () => {
    setLoading(true);
    setError("");
    
    try {
      const res = await axios.post("http://127.0.0.1:8000/tax/calculate-salary", {
        gross_salary: grossSalary,
        tax_class: taxClass,
        state: state,
        church_tax: churchTax,
        has_children: hasChildren
      });
      setSalaryResult(res.data);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to calculate salary");
    } finally {
      setLoading(false);
    }
  };
  
  const handleTaxClassComparison = async () => {
    setLoading(true);
    setError("");
    
    try {
      const res = await axios.post("http://127.0.0.1:8000/tax/compare-classes", {
        gross_salary: grossSalary,
        state: state
      });
      setComparisonResult(res.data);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to compare tax classes");
    } finally {
      setLoading(false);
    }
  };
  
  const handleFreelancerCalculation = async () => {
    setLoading(true);
    setError("");
    
    try {
      const res = await axios.post("http://127.0.0.1:8000/tax/freelancer", {
        annual_income: annualIncome,
        expenses: expenses,
        has_vat: hasVat,
        has_children: hasChildren
      });
      setFreelancerResult(res.data);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to calculate freelancer tax");
    } finally {
      setLoading(false);
    }
  };
  
  // Integration with Job Agent
  const importFromJobAgent = () => {
    // This would get the salary from the selected job in Job Agent
    const savedSalary = localStorage.getItem("selectedJobSalary");
    if (savedSalary) {
      setGrossSalary(parseInt(savedSalary));
      setJobSalary(parseInt(savedSalary));
    } else {
      alert("No salary data found from Job Agent. Please search for jobs first.");
    }
  };

  const taxClasses = [
    { value: "1", label: "Class I - Single, Divorced, Widowed" },
    { value: "2", label: "Class II - Single Parents" },
    { value: "3", label: "Class III - Married (higher earner)" },
    { value: "4", label: "Class IV - Married (similar income)" },
    { value: "5", label: "Class V - Married (lower earner)" },
    { value: "6", label: "Class VI - Second job" }
  ];
  
  const germanStates = [
    "Berlin", "Bavaria", "Hamburg", "Hesse", "North Rhine-Westphalia",
    "Baden-Württemberg", "Lower Saxony", "Schleswig-Holstein", "Brandenburg"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gray-800/50 rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">💰</span>
            <span className="text-sm text-gray-300">German Tax & Salary Expert</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Tax & Salary Agent 💰
          </h1>
          <p className="text-gray-400 mt-3 text-lg">
            Calculate net salary • Tax classes • Freelancer vs Employee • Smart tax optimization
          </p>
          
          {/* Integration Badge */}
          <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full">
            <span className="text-sm">🔥 Integrated with Job Agent - Import salaries directly from job listings</span>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="max-w-5xl mx-auto mb-6">
          <div className="flex flex-wrap gap-2 border-b border-gray-700">
            {[
              { id: "salary", label: "💰 Salary Calculator", icon: "💰" },
              { id: "classes", label: "📊 Compare Tax Classes", icon: "📊" },
              { id: "freelancer", label: "🎨 Freelancer Tax", icon: "🎨" },
              { id: "guide", label: "📖 Tax Guide", icon: "📖" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-medium transition-all ${
                  activeTab === tab.id
                    ? "text-green-400 border-b-2 border-green-500"
                    : "text-gray-400 hover:text-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        
        {/* Salary Calculator Tab */}
        {activeTab === "salary" && (
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Input Form */}
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <h2 className="text-xl font-semibold text-green-400 mb-4">Calculate Your Net Salary</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Gross Annual Salary (€)</label>
                    <input
                      type="number"
                      value={grossSalary}
                      onChange={(e) => setGrossSalary(parseInt(e.target.value))}
                      className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                    />
                    <button
                      onClick={importFromJobAgent}
                      className="mt-2 text-sm text-purple-400 hover:text-purple-300"
                    >
                      🔥 Import from Job Agent
                    </button>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Tax Class (Steuerklasse)</label>
                    <select
                      value={taxClass}
                      onChange={(e) => setTaxClass(e.target.value)}
                      className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                    >
                      {taxClasses.map(tc => (
                        <option key={tc.value} value={tc.value}>{tc.label}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Federal State</label>
                    <select
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                    >
                      {germanStates.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-gray-300">Church Tax (Kirchensteuer)</label>
                    <button
                      onClick={() => setChurchTax(!churchTax)}
                      className={`px-4 py-2 rounded-lg ${
                        churchTax ? "bg-green-500 text-white" : "bg-gray-700 text-gray-300"
                      }`}
                    >
                      {churchTax ? "Yes" : "No"}
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-gray-300">Has Children</label>
                    <button
                      onClick={() => setHasChildren(!hasChildren)}
                      className={`px-4 py-2 rounded-lg ${
                        hasChildren ? "bg-green-500 text-white" : "bg-gray-700 text-gray-300"
                      }`}
                    >
                      {hasChildren ? "Yes" : "No"}
                    </button>
                  </div>
                  
                  <button
                    onClick={handleSalaryCalculation}
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-green-500 to-blue-500 p-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
                  >
                    {loading ? "Calculating..." : "Calculate Net Salary"}
                  </button>
                </div>
              </div>
              
              {/* Results */}
              {salaryResult && (
                <div className="bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-xl p-6 border border-green-500/20">
                  <h2 className="text-xl font-semibold text-green-400 mb-4">Your Net Salary</h2>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                      <p className="text-sm text-gray-400">Gross Monthly</p>
                      <p className="text-2xl font-bold text-white">€{salaryResult.gross_monthly.toLocaleString()}</p>
                    </div>
                    <div className="text-center p-4 bg-green-500/20 rounded-lg">
                      <p className="text-sm text-gray-300">Net Monthly</p>
                      <p className="text-3xl font-bold text-green-400">€{salaryResult.net_monthly.toLocaleString()}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Tax Class:</span>
                      <span className="text-white font-semibold">{salaryResult.tax_class_name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Effective Tax Rate:</span>
                      <span className="text-yellow-400">{salaryResult.effective_tax_rate}%</span>
                    </div>
                  </div>
                  
                  <details className="mt-4">
                    <summary className="cursor-pointer text-sm text-blue-400">View Deductions Breakdown</summary>
                    <div className="mt-3 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Income Tax:</span>
                        <span>€{salaryResult.deductions_breakdown.income_tax.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Solidarity Surcharge:</span>
                        <span>€{salaryResult.deductions_breakdown.solidarity_surcharge.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pension Insurance:</span>
                        <span>€{salaryResult.deductions_breakdown.pension_insurance.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Health Insurance:</span>
                        <span>€{salaryResult.deductions_breakdown.health_insurance.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Unemployment Insurance:</span>
                        <span>€{salaryResult.deductions_breakdown.unemployment_insurance.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Care Insurance:</span>
                        <span>€{salaryResult.deductions_breakdown.care_insurance.toLocaleString()}</span>
                      </div>
                    </div>
                  </details>
                </div>
              )}
            </div>
          </div>
        )}
        
        {/* Compare Tax Classes Tab */}
        {activeTab === "classes" && (
          <div className="max-w-5xl mx-auto">
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 mb-6">
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Gross Annual Salary (€)</label>
                  <input
                    type="number"
                    value={grossSalary}
                    onChange={(e) => setGrossSalary(parseInt(e.target.value))}
                    className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Federal State</label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                  >
                    {germanStates.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <button
                onClick={handleTaxClassComparison}
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
              >
                {loading ? "Comparing..." : "Compare All Tax Classes"}
              </button>
            </div>
            
            {comparisonResult && (
              <div className="space-y-4">
                <div className="bg-green-500/10 rounded-xl p-4 border border-green-500/20">
                  <h3 className="font-semibold text-green-400">🏆 Best Tax Class for You</h3>
                  <p className="text-xl font-bold text-white mt-1">{comparisonResult.best_class_name}</p>
                  <p className="text-sm text-gray-400">Potential savings: €{comparisonResult.potential_savings.toLocaleString()}/year</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {Object.entries(comparisonResult.comparison).map(([classId, data]) => (
                    <div key={classId} className={`p-4 rounded-lg border ${
                      classId === comparisonResult.best_class 
                        ? "bg-green-500/20 border-green-500" 
                        : "bg-gray-700/30 border-gray-600"
                    }`}>
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-bold text-white">Class {classId}</span>
                        <span className="text-xs text-gray-400">{data.name}</span>
                      </div>
                      <p className="text-2xl font-bold text-green-400">€{data.net_monthly.toLocaleString()}</p>
                      <p className="text-xs text-gray-400">per month</p>
                      <p className="text-xs text-gray-500 mt-2">Effective rate: {data.effective_rate}%</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Freelancer Tab */}
        {activeTab === "freelancer" && (
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <h2 className="text-xl font-semibold text-orange-400 mb-4">Freelancer Tax Calculator</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Annual Income (€)</label>
                    <input
                      type="number"
                      value={annualIncome}
                      onChange={(e) => setAnnualIncome(parseInt(e.target.value))}
                      className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Business Expenses (€)</label>
                    <input
                      type="number"
                      value={expenses}
                      onChange={(e) => setExpenses(parseInt(e.target.value))}
                      className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-gray-300">Registered for VAT (Umsatzsteuer)</label>
                    <button
                      onClick={() => setHasVat(!hasVat)}
                      className={`px-4 py-2 rounded-lg ${
                        hasVat ? "bg-orange-500 text-white" : "bg-gray-700 text-gray-300"
                      }`}
                    >
                      {hasVat ? "Yes" : "No"}
                    </button>
                  </div>
                  
                  <button
                    onClick={handleFreelancerCalculation}
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 p-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
                  >
                    {loading ? "Calculating..." : "Calculate Freelancer Tax"}
                  </button>
                </div>
              </div>
              
              {freelancerResult && (
                <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-xl p-6 border border-orange-500/20">
                  <h2 className="text-xl font-semibold text-orange-400 mb-4">Your Freelancer Summary</h2>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Annual Revenue:</span>
                      <span className="text-white">€{freelancerResult.annual_income.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Expenses:</span>
                      <span className="text-white">€{freelancerResult.expenses.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between border-t border-gray-600 pt-2">
                      <span className="text-gray-300 font-semibold">Profit:</span>
                      <span className="text-white font-semibold">€{freelancerResult.profit.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Income Tax:</span>
                      <span className="text-red-400">€{freelancerResult.income_tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Health Insurance:</span>
                      <span className="text-red-400">€{freelancerResult.health_insurance.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between border-t border-gray-600 pt-2">
                      <span className="text-gray-300 font-semibold">Net Income:</span>
                      <span className="text-green-400 text-xl font-bold">€{freelancerResult.net_income.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Monthly Take-home:</span>
                      <span className="text-green-400 font-semibold">€{freelancerResult.monthly_take_home.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Effective Tax Rate:</span>
                      <span className="text-yellow-400">{freelancerResult.effective_tax_rate}%</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 p-3 bg-blue-500/10 rounded-lg">
                    <p className="text-sm text-blue-400">💡 {freelancerResult.recommendation}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
        
        {/* Tax Guide Tab */}
        {activeTab === "guide" && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <h2 className="text-2xl font-semibold text-blue-400 mb-4">German Tax System Guide</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-yellow-400 mb-2">📊 Tax Classes (Steuerklassen)</h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-gray-700/30 rounded-lg">
                      <p className="font-semibold text-white">Class I - Single</p>
                      <p className="text-sm text-gray-400">For unmarried, divorced, or widowed individuals without children</p>
                    </div>
                    <div className="p-3 bg-gray-700/30 rounded-lg">
                      <p className="font-semibold text-white">Class II - Single Parents</p>
                      <p className="text-sm text-gray-400">Single parents with at least one child living at home</p>
                    </div>
                    <div className="p-3 bg-gray-700/30 rounded-lg">
                      <p className="font-semibold text-white">Class III/V - Married Couples</p>
                      <p className="text-sm text-gray-400">Combination for couples with different income levels</p>
                    </div>
                    <div className="p-3 bg-gray-700/30 rounded-lg">
                      <p className="font-semibold text-white">Class IV - Married Similar Income</p>
                      <p className="text-sm text-gray-400">For couples earning similar amounts</p>
                    </div>
                    <div className="p-3 bg-gray-700/30 rounded-lg">
                      <p className="font-semibold text-white">Class VI - Second Job</p>
                      <p className="text-sm text-gray-400">For additional employment (highest tax rate)</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-yellow-400 mb-2">📝 Tax Tips for 2024</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li>• <span className="text-green-400">Tax-free allowance:</span> €11,604 per person</li>
                    <li>• <span className="text-green-400">Home office deduction:</span> €6/day (max €600/year)</li>
                    <li>• <span className="text-green-400">Moving expenses:</span> Deductible for job-related moves</li>
                    <li>• <span className="text-green-400">Work equipment:</span> Laptop, monitor, desk fully deductible</li>
                    <li>• <span className="text-green-400">Tax filing deadline:</span> July 31 (with advisor) / September 2 (self)</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-purple-500/10 rounded-lg">
                  <h3 className="font-semibold text-purple-400 mb-2">🔥 Integration with Job Agent</h3>
                  <p className="text-sm text-gray-300">
                    When you find a job in the Job Agent, you can import the salary directly into this calculator.
                    This helps you understand your actual take-home pay before accepting an offer.
                  </p>
                </div>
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
      </div>
    </div>
  );
}