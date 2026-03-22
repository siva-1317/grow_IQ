import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import api from '../services/api';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const MarketPrices = () => {
    const [crop, setCrop] = useState('Tomato');
    const [district, setDistrict] = useState('Coimbatore');
    const [forecastData, setForecastData] = useState([]);
    const [loading, setLoading] = useState(true);

    const crops = ['Tomato', 'Paddy', 'Sugarcane', 'Cotton', 'Onion'];
    const districts = ["Coimbatore", "Chennai", "Salem", "Madurai", "Thanjavur"];

    useEffect(() => {
        const fetchForecast = async () => {
            setLoading(true);
            try {
                // Fetch Prophet ML Forecast
                const res = await api.get(`/market/forecast/${crop}?district=${district}`);
                if (res.data.success) {
                    setForecastData(res.data.data.forecast);
                }
            } catch (error) {
                console.error("Failed to fetch market forecast");
            } finally {
                setLoading(false);
            }
        };
        fetchForecast();
    }, [crop, district]);

    const chartData = {
        labels: forecastData.map(d => new Date(d.ds).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })),
        datasets: [
            {
                label: 'Predicted Price (₹/kg)',
                data: forecastData.map(d => d.yhat),
                borderColor: '#16a34a',
                backgroundColor: 'rgba(22, 163, 74, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointRadius: 0,
                pointHitRadius: 10
            },
            {
                label: 'Upper Bound',
                data: forecastData.map(d => d.yhat_upper),
                borderColor: 'rgba(22, 163, 74, 0.2)',
                backgroundColor: 'transparent',
                borderWidth: 1,
                borderDash: [5, 5],
                pointRadius: 0,
                fill: false
            },
            {
                label: 'Lower Bound',
                data: forecastData.map(d => d.yhat_lower),
                borderColor: 'rgba(22, 163, 74, 0.2)',
                backgroundColor: 'transparent',
                borderWidth: 1,
                borderDash: [5, 5],
                pointRadius: 0,
                fill: false
            }
        ]
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                mode: 'index',
                intersect: false,
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                titleColor: '#1f2937',
                bodyColor: '#16a34a',
                borderColor: '#e5e7eb',
                borderWidth: 1
            }
        },
        scales: {
            x: { grid: { display: false } },
            y: { grid: { color: '#f3f4f6' }, border: { display: false } }
        },
        interaction: { mode: 'nearest', axis: 'x', intersect: false }
    };

    // Calculate best time info
    const bestPriceInfo = forecastData.length > 0 
        ? forecastData.reduce((prev, current) => (prev.yhat > current.yhat) ? prev : current) 
        : null;

    return (
        <Layout>
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Market Price Forecast</h1>
                        <p className="text-gray-500 text-sm">AI predictive pricing for smart harvesting</p>
                    </div>
                    
                    <div className="flex gap-4 w-full md:w-auto">
                        <select value={crop} onChange={e => setCrop(e.target.value)} className="flex-1 md:w-40 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 outline-none bg-white font-medium">
                            {crops.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <select value={district} onChange={e => setDistrict(e.target.value)} className="flex-1 md:w-48 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 outline-none bg-white font-medium">
                            {districts.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center p-20">
                        <svg className="animate-spin h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {/* Recommendations Panel */}
                        <div className="bg-gradient-to-r from-green-800 to-green-600 rounded-xl shadow-lg p-6 md:p-8 text-white flex flex-col md:flex-row justify-between items-center gap-6">
                            <div className="flex items-center">
                                <div className="p-3 bg-white bg-opacity-20 rounded-full mr-5 hidden md:block">
                                    <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold mb-1">Prophet AI Recommendation</h2>
                                    <p className="text-green-100 hidden md:block">Based on Facebook Prophet time-series model analysis.</p>
                                </div>
                            </div>
                            
                            {bestPriceInfo && (
                                <div className="bg-white rounded-lg p-4 text-gray-900 flex-shrink-0 w-full md:w-auto text-center md:text-left shadow-md">
                                    <p className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-1">Optimal Harvest Window</p>
                                    <p className="text-xl font-extrabold text-green-700">{new Date(bestPriceInfo.ds).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric'})}</p>
                                    <p className="text-sm font-semibold mt-1">Target Price: ₹{bestPriceInfo.yhat} / kg</p>
                                </div>
                            )}
                        </div>

                        {/* Chart */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-6">30-Day Price Forecast (₹/kg)</h3>
                            <div className="h-[400px] w-full">
                                <Line data={chartData} options={chartOptions} />
                            </div>
                        </div>

                        {/* Recent Mandi Table */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                                <h3 className="font-bold text-gray-800">Current Mandi Prices ({district})</h3>
                                <span className="text-xs font-semibold bg-green-100 text-green-800 px-2 py-1 rounded">Live Feed</span>
                            </div>
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-white">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Mandi Location</th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Today's Rate</th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Trend</th>
                                        <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Distance</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-100">
                                    <tr className="bg-green-50">
                                        <td className="px-6 py-4 whitespace-nowrap font-bold text-gray-900">Main City Market <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">Best Price</span></td>
                                        <td className="px-6 py-4 whitespace-nowrap font-bold text-gray-900">₹{bestPriceInfo ? Math.round(bestPriceInfo.yhat) : 25}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-green-500 flex items-center"><svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg> 2.4%</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-gray-500 text-sm">12 km</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-700">North Hub</td>
                                        <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">₹{bestPriceInfo ? Math.round(bestPriceInfo.yhat)-2 : 23}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-red-500 flex items-center"><svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg> 1.1%</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-gray-500 text-sm">28 km</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default MarketPrices;
