import React, { useState } from "react";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const NewCropPlan = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    landAreaAcres: "",
    soilType: "Red loam",
    waterSources: ["Borewell"],
    season: "Kharif",
    totalBudgetRs: "",
    preferredCrop: "",
    rainfallMm: "",
    temperatureC: "",
  });

  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onChange = (e) => {
    if (e.target.name === "waterSources") {
      const values = Array.from(
        e.target.selectedOptions,
        (option) => option.value,
      );
      setFormData({ ...formData, waterSources: values });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const reqData = {
        ...formData,
        landAreaAcres: Number(formData.landAreaAcres),
        totalBudgetRs: Number(formData.totalBudgetRs),
        rainfallMm: formData.rainfallMm ? Number(formData.rainfallMm) : 0,
        temperatureC: formData.temperatureC ? Number(formData.temperatureC) : 0,
      };
      const res = await api.post("/crop/suggest", reqData);
      if (res.data.success) {
        setSuggestions(res.data.data.predictions);
      }
    } catch (err) {
      setError(err.response?.data?.error || "Failed to get suggestions");
    } finally {
      setLoading(false);
    }
  };

 const selectCrop = async (prediction) => {
    try {
        const reqData = {
            // farm details — cleaned field names
            landAreaAcres:    Number(formData.landAreaAcres),
            soilType:         formData.soilType,
            waterSources:     formData.waterSources,
            season:           formData.season,
            totalBudgetRs:    Number(formData.totalBudgetRs),
            rainfallMm:       Number(formData.rainfallMm) || 0,
            temperatureC:     Number(formData.temperatureC) || 0,

            // ML result
            selectedCrop:           prediction.crop,
            mlRank:                 prediction.rank,
            confidencePercentage:   prediction.confidence,
            expectedYieldPerAcre:   prediction.yield,
            estimatedRevenuePerAcre: prediction.revenue,
            estimatedCostPerAcre:   prediction.cost,
            estimatedProfit:        prediction.profit,
            totalEstimatedProfit:   prediction.total_profit,

            // status
            status: 'Planned'
        }

        const res = await api.post('/crop/plans', reqData)

        if (res.data.success) {
            navigate(`/crop-plans/${res.data.data._id}`)
        } else {
            alert(res.data.error || 'Error saving crop plan')
        }

    } catch (err) {
        console.error('Save crop plan error:', err)
        alert(err.response?.data?.error || 'Error saving crop plan')
    }
}

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">New Crop Plan</h1>
          <p className="text-gray-500 text-sm">
            Fill in your field details to get ML suggestions
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
          <form onSubmit={onSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Land Area (Acres)
                </label>
                <input
                  type="number"
                  step="0.1"
                  name="landAreaAcres"
                  value={formData.landAreaAcres}
                  onChange={onChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                  placeholder="e.g. 2.5"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Total Budget (Rs)
                </label>
                <input
                  type="number"
                  name="totalBudgetRs"
                  value={formData.totalBudgetRs}
                  onChange={onChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                  placeholder="e.g. 50000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Soil Type
                </label>
                <select
                  name="soilType"
                  value={formData.soilType}
                  onChange={onChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 bg-white"
                >
                  <option value="Red loam">Red loam</option>
                  <option value="Clay">Clay</option>
                  <option value="Sandy loam">Sandy loam</option>
                  <option value="Black">Black</option>
                  <option value="Alluvial">Alluvial</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Season
                </label>
                <select
                  name="season"
                  value={formData.season}
                  onChange={onChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 bg-white"
                >
                  <option value="Kharif">Kharif 2026</option>
                  <option value="Rabi">Rabi 2026</option>
                  <option value="Summer">Summer 2026</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Water Source
                </label>
                <select
                  multiple
                  name="waterSources"
                  value={formData.waterSources}
                  onChange={onChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 bg-white h-24"
                >
                  <option value="Borewell">Borewell</option>
                  <option value="Canal">Canal</option>
                  <option value="Rain">Rain</option>
                </select>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expected Rainfall (mm) - Optional
                  </label>
                  <input
                    type="number"
                    name="rainfallMm"
                    value={formData.rainfallMm}
                    onChange={onChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                    placeholder="e.g. 400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Avg Temperature (°C) - Optional
                  </label>
                  <input
                    type="number"
                    name="temperatureC"
                    value={formData.temperatureC}
                    onChange={onChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                    placeholder="e.g. 28"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center shadow-md"
              >
                {loading && (
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                )}
                Get ML Suggestions
              </button>
            </div>
          </form>
        </div>

        {suggestions.length > 0 && (
          <div className="mt-8 animate-fade-in-up">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <svg
                className="h-6 w-6 text-green-500 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
              AI Recommendations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {suggestions.map((pred, i) => (
                <div
                  key={i}
                  className={`bg-white rounded-xl border-2 overflow-hidden shadow-sm hover:shadow-lg transition-transform transform hover:-translate-y-1 ${i === 0 ? "border-green-500" : "border-gray-200"}`}
                >
                  {i === 0 && (
                    <div className="bg-green-500 text-white text-xs font-bold uppercase tracking-wider text-center py-1">
                      Top Match
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold text-gray-900">
                        {pred.crop}
                      </h3>
                      <span className="text-3xl">#{pred.rank}</span>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600 font-medium">
                          Match Confidence
                        </span>
                        <span className="text-green-600 font-bold">
                          {pred.confidence}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${pred.confidence}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="space-y-2 mb-6 text-sm">
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Exp. Yield / Acre</span>
                        <span className="font-semibold text-gray-800">
                          {pred.yield} kg
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Est. Cost / Acre</span>
                        <span className="font-semibold text-red-600">
                          ₹{pred.cost}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">
                          Est. Revenue / Acre
                        </span>
                        <span className="font-semibold text-green-600">
                          ₹{pred.revenue}
                        </span>
                      </div>
                      <div className="flex justify-between pt-1">
                        <span className="text-gray-700 font-medium">
                          Net Profit / Acre
                        </span>
                        <span className="font-bold text-green-700">
                          ₹{pred.revenue - pred.cost}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => selectCrop(pred)}
                      className={`w-full py-2.5 rounded-lg font-medium transition ${i === 0 ? "bg-green-600 text-white hover:bg-green-700" : "bg-green-50 text-green-700 hover:bg-green-100"}`}
                    >
                      Select {pred.crop}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default NewCropPlan;
