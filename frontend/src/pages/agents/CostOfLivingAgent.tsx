import { useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

interface CostBreakdown {
  rent: number;
  food: number;
  transport: number;
  insurance: number;
  utilities: number;
  leisure: number;
}

interface CostData {
  city: string;
  total_monthly: number;
  total_range: { min: number; max: number };
  breakdown: CostBreakdown;
  lifestyle: string;
  room_type: string;
  pros: string[];
  cons: string[];
}

interface ComparisonData {
  comparison: Array<{ city: string; total_monthly: number; range: any }>;
  cheapest: { city: string; total_monthly: number };
  most_expensive: { city: string; total_monthly: number };
}

interface BudgetPlan {
  monthly_income: number;
  total_expenses: number;
  savings: number;
  savings_rate: number;
  budget_breakdown: CostBreakdown;
  budget_allocation_percent: Record<string, number>;
  recommendations: string[];
}

interface CostResponse {
  analysis: string;
  cost_data?: CostData;
  comparison?: ComparisonData;
  cheapest_cities?: { cheapest_cities: CostData[] };
  personal_budget?: BudgetPlan;
  saving_tips?: any;
  intent: string;
}

export default function CostOfLivingAgent() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [lifestyle, setLifestyle] = useState("student");
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<CostResponse | null>(null);
  const [error, setError] = useState("");
  const [activeView, setActiveView] = useState("overview");

  const germanCities = [
    "Berlin", "Munich", "Hamburg", "Cologne", "Frankfurt",
    "Stuttgart", "Leipzig", "Dresden", "Hannover", "Dortmund"
  ];

  const lifestyles = [
    { id: "budget", name: "Budget", icon: "💰", multiplier: 0.7 },
    { id: "student", name: "Student", icon: "🎓", multiplier: 0.8 },
    { id: "moderate", name: "Moderate", icon: "⭐", multiplier: 1.0 },
    { id: "comfortable", name: "Comfortable", icon: "✨", multiplier: 1.3 },
    { id: "luxury", name: "Luxury", icon: "💎", multiplier: 1.8 }
  ];

  const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'];

  const searchCostInfo = async () => {
    if (!query && !city) {
      setError("Please enter a city or question");
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const payload: any = {
        query: query || `Cost of living in ${city}`,
        city: city || null,
        lifestyle: lifestyle,
      };
      
      if (monthlyIncome) {
        payload.monthly_income = parseFloat(monthlyIncome);
      }

      const res = await axios.post<CostResponse>("http://127.0.0.1:8000/cost-of-living", payload);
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

  const getPieData = (breakdown: CostBreakdown) => {
    return [
      { name: "Rent", value: breakdown.rent },
      { name: "Food", value: breakdown.food },
      { name: "Transport", value: breakdown.transport },
      { name: "Insurance", value: breakdown.insurance },
      { name: "Utilities", value: breakdown.utilities },
      { name: "Leisure", value: breakdown.leisure }
    ];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gray-800/50 rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">💰</span>
            <span className="text-sm text-gray-300">Financial Planning AI</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-400 via-blue-400 to-green-400 bg-clip-text text-transparent">
            Cost of Living & Budget Agent 💰
          </h1>
          <p className="text-gray-400 mt-3 text-lg">
            Calculate monthly costs, compare cities, and create personalized budget plans
          </p>
        </div>

        {/* Search Section */}
        <div className="max-w-4xl mx-auto mb-6">
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="City (e.g., Berlin, Munich)"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  list="cities"
                  className="p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                />
                <datalist id="cities">
                  {germanCities.map(c => <option key={c} value={c} />)}
                </datalist>
                
                <select
                  value={lifestyle}
                  onChange={(e) => setLifestyle(e.target.value)}
                  className="p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
                >
                  {lifestyles.map(ls => (
                    <option key={ls.id} value={ls.id}>{ls.icon} {ls.name}</option>
                  ))}
                </select>
              </div>
              
              <input
                type="number"
                placeholder="Monthly Income (€) - Optional for budget plan"
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(e.target.value)}
                className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
              />
              
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g., Compare Berlin vs Munich, or Cheapest cities in Germany"
                rows={2}
                className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-500"
              />
              
              <button
                onClick={searchCostInfo}
                disabled={loading}
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 p-4 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 transition-all"
              >
                {loading ? "Calculating..." : "💰 Calculate Cost of Living"}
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
            <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-xl p-6 border border-green-500/20">
              <h2 className="text-xl font-semibold text-green-400 mb-3 flex items-center gap-2">
                <span>🤖</span> AI Financial Advisor
              </h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{data.analysis}</p>
            </div>

            {/* Single City View */}
            {data.cost_data && (
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Cost Summary */}
                <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                  <h2 className="text-2xl font-bold text-white mb-2">{data.cost_data.city}</h2>
                  <div className="mb-4">
                    <p className="text-4xl font-bold text-green-400">€{data.cost_data.total_monthly}</p>
                    <p className="text-gray-400">per month ({data.cost_data.lifestyle} lifestyle)</p>
                    <p className="text-sm text-gray-500">Range: €{data.cost_data.total_range.min} - €{data.cost_data.total_range.max}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="p-3 bg-gray-700/30 rounded-lg">
                      <p className="text-xs text-gray-400">Room Type</p>
                      <p className="text-sm font-semibold">{data.cost_data.room_type.replace('_', ' ').toUpperCase()}</p>
                    </div>
                    <div className="p-3 bg-gray-700/30 rounded-lg">
                      <p className="text-xs text-gray-400">Lifestyle</p>
                      <p className="text-sm font-semibold capitalize">{data.cost_data.lifestyle}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-semibold text-green-400">✅ Pros</h3>
                    <ul className="list-disc list-inside text-sm text-gray-300">
                      {data.cost_data.pros?.slice(0, 3).map((pro, i) => (
                        <li key={i}>{pro}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="space-y-2 mt-3">
                    <h3 className="font-semibold text-red-400">⚠️ Cons</h3>
                    <ul className="list-disc list-inside text-sm text-gray-300">
                      {data.cost_data.cons?.slice(0, 3).map((con, i) => (
                        <li key={i}>{con}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Chart */}
                <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                  <h3 className="text-lg font-semibold text-white mb-4">Monthly Expense Breakdown</h3>
                  <ResponsiveContainer width="100%" height={300}>
                <PieChart>
  <Pie
    data={getPieData(data.cost_data.breakdown)}
    cx="50%"
    cy="50%"
    labelLine={false}
    label={({ name, percent }) => {
      // Add null check for percent
      if (percent === undefined) return `${name} 0%`;
      return `${name} ${(percent * 100).toFixed(0)}%`;
    }}
    outerRadius={80}
    fill="#8884d8"
    dataKey="value"
  >
    {getPieData(data.cost_data.breakdown).map((entry, index) => (
      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
    ))}
  </Pie>
  <Tooltip />
</PieChart>
                  </ResponsiveContainer>
                  
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    {Object.entries(data.cost_data.breakdown).map(([key, value]) => (
                      <div key={key} className="flex justify-between text-sm">
                        <span className="capitalize text-gray-400">{key}:</span>
                        <span className="font-semibold text-white">€{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Comparison View */}
            {data.comparison && (
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <h2 className="text-xl font-semibold text-blue-400 mb-4">City Comparison</h2>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={data.comparison.comparison}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="city" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="total_monthly" fill="#4ECDC4" name="Monthly Cost (€)" />
                  </BarChart>
                </ResponsiveContainer>
                
                {data.comparison.cheapest && (
                  <div className="mt-4 p-4 bg-green-500/10 rounded-lg">
                    <p className="text-sm text-green-400">
                      🏆 Cheapest: {data.comparison.cheapest.city} (€{data.comparison.cheapest.total_monthly}/month)
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Cheapest Cities */}
            {data.cheapest_cities && (
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <h2 className="text-xl font-semibold text-yellow-400 mb-4">💰 Cheapest Cities in Germany</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {data.cheapest_cities.cheapest_cities.map((city, idx) => (
                    <div key={idx} className="p-4 bg-gray-700/30 rounded-lg">
                      <h3 className="font-semibold text-white">{city.city}</h3>
                      <p className="text-2xl font-bold text-green-400">€{city.total_monthly}</p>
                      <p className="text-xs text-gray-400">per month</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Personal Budget Plan */}
            {data.personal_budget && (
              <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl p-6 border border-purple-500/20">
                <h2 className="text-xl font-semibold text-purple-400 mb-4">📊 Your Personal Budget Plan</h2>
                
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div className="p-4 bg-gray-800/50 rounded-lg text-center">
                    <p className="text-sm text-gray-400">Monthly Income</p>
                    <p className="text-2xl font-bold text-green-400">€{data.personal_budget.monthly_income}</p>
                  </div>
                  <div className="p-4 bg-gray-800/50 rounded-lg text-center">
                    <p className="text-sm text-gray-400">Total Expenses</p>
                    <p className="text-2xl font-bold text-red-400">€{data.personal_budget.total_expenses}</p>
                  </div>
                  <div className="p-4 bg-gray-800/50 rounded-lg text-center">
                    <p className="text-sm text-gray-400">Monthly Savings</p>
                    <p className={`text-2xl font-bold ${data.personal_budget.savings >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      €{data.personal_budget.savings}
                    </p>
                    <p className="text-xs text-gray-400">({data.personal_budget.savings_rate.toFixed(1)}% savings rate)</p>
                  </div>
                </div>
                
                <div className="grid lg:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-white mb-3">Budget Allocation</h3>
                    <div className="space-y-2">
                      {Object.entries(data.personal_budget.budget_allocation_percent).map(([key, value]) => (
                        <div key={key}>
                          <div className="flex justify-between text-sm">
                            <span className="capitalize text-gray-400">{key}</span>
                            <span className="text-white">{value}%</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: `${value}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-white mb-3">Recommendations</h3>
                    <ul className="space-y-2">
                      {data.personal_budget.recommendations.map((rec, i) => (
                        <li key={i} className="text-sm text-gray-300">{rec}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Saving Tips */}
            {data.saving_tips && data.saving_tips.tips && (
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <h2 className="text-xl font-semibold text-yellow-400 mb-4">💡 Money Saving Tips</h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {data.saving_tips.tips.slice(0, 6).map((tip: any, idx: number) => (
                    <div key={idx} className="p-3 bg-gray-700/30 rounded-lg">
                      <p className="font-semibold text-white">{tip.tip}</p>
                      <p className="text-sm text-green-400">Save: {tip.savings}</p>
                      <p className="text-xs text-gray-500">Difficulty: {tip.difficulty}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Initial State */}
        {!loading && !error && !data && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">💰</div>
            <p className="text-gray-400 text-lg">Plan your finances in Germany</p>
            <p className="text-sm text-gray-500 mt-2">
              Calculate monthly costs, compare cities, and create a personalized budget
            </p>
            
            <div className="max-w-3xl mx-auto mt-8">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-gray-800/30 p-4 rounded-lg text-center">
                  <div className="text-2xl mb-2">🏠</div>
                  <div className="font-semibold text-white">Leipzig</div>
                  <div className="text-green-400">€800-1000/month</div>
                  <div className="text-xs text-gray-500">Cheapest major city</div>
                </div>
                <div className="bg-gray-800/30 p-4 rounded-lg text-center">
                  <div className="text-2xl mb-2">🏙️</div>
                  <div className="font-semibold text-white">Berlin</div>
                  <div className="text-yellow-400">€1200-1500/month</div>
                  <div className="text-xs text-gray-500">Most popular</div>
                </div>
                <div className="bg-gray-800/30 p-4 rounded-lg text-center">
                  <div className="text-2xl mb-2">🏔️</div>
                  <div className="font-semibold text-white">Munich</div>
                  <div className="text-red-400">€1400-2000/month</div>
                  <div className="text-xs text-gray-500">Most expensive</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}