import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../services/api';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState({ activeCrops: 0, totalLand: 0, predictedYield: 0, investment: 0 });
    const [prices, setPrices] = useState([]);
    
    useEffect(() => {
        // Fetch dummy dashboard data for now
        const fetchDashboardData = async () => {
            try {
                // Assuming land array and some market prices
                setStats({
                    activeCrops: 2,
                    totalLand: user?.totalLandAcres || 5,
                    predictedYield: 4500,
                    investment: 25000
                });
                
                // Fetch market prices for top crops
                const res = await api.get('/market/tomato');
                if(res.data.success) {
                    setPrices(res.data.data.slice(0, 3));
                }
            } catch (error) {
                console.error("Dashboard data fetch error", error);
            }
        };
        fetchDashboardData();
    }, [user]);

    const dateStr = new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <Layout>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Good morning, {user?.fullName?.split(' ')[0]}</h1>
                <p className="text-gray-500 mt-1">{dateStr} • {user?.district} District</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-green-100 text-green-600">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <h3 className="text-gray-500 text-sm font-medium">Active Crops</h3>
                            <p className="text-2xl font-bold text-gray-900">{stats.activeCrops}</p>
                        </div>
                    </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <h3 className="text-gray-500 text-sm font-medium">Land Under Cultivation</h3>
                            <p className="text-2xl font-bold text-gray-900">{stats.totalLand} Acres</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <h3 className="text-gray-500 text-sm font-medium">Predicted Yield</h3>
                            <p className="text-2xl font-bold text-gray-900">{stats.predictedYield} kg</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-red-100 text-red-600">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <h3 className="text-gray-500 text-sm font-medium">Total Investment</h3>
                            <p className="text-2xl font-bold text-gray-900">₹{stats.investment}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Active Crops */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-gray-900">Active Crops</h2>
                            <Link to="/crop-plans" className="text-sm font-semibold text-green-600 hover:text-green-700">View All →</Link>
                        </div>
                        
                        <div className="space-y-4">
                            {/* Dummy Card 1 */}
                            <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-800">Tomato (PKM-1)</h3>
                                        <p className="text-sm text-gray-500 mt-1">Planted 45 days ago • 2 Acres</p>
                                    </div>
                                    <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">Flowering Phase</span>
                                </div>
                                <div className="mt-4 pt-4 border-t border-gray-200 flex gap-3">
                                    <button className="text-xs bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded hover:bg-gray-50 font-medium">Log Work</button>
                                    <button className="text-xs bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded hover:bg-gray-50 font-medium">Add Expense</button>
                                    <button className="text-xs bg-green-50 border border-green-200 text-green-700 px-3 py-1.5 rounded hover:bg-green-100 font-medium ml-auto">Predict Yield</button>
                                </div>
                            </div>

                            {/* Dummy Card 2 */}
                            <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-800">Paddy (IR-64)</h3>
                                        <p className="text-sm text-gray-500 mt-1">Planted 12 days ago • 3 Acres</p>
                                    </div>
                                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">Vegetative Phase</span>
                                </div>
                                <div className="mt-4 pt-4 border-t border-gray-200 flex gap-3">
                                    <button className="text-xs bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded hover:bg-gray-50 font-medium">Log Work</button>
                                    <button className="text-xs bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded hover:bg-gray-50 font-medium">Add Expense</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="space-y-8">
                    {/* Quick Actions */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
                        <div className="grid grid-cols-2 gap-3">
                            <Link to="/crop-plans/new" className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-green-50 hover:text-green-700 border border-transparent hover:border-green-200 transition group">
                                <svg className="h-8 w-8 text-gray-400 group-hover:text-green-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
                                <span className="text-sm font-medium text-center text-gray-700 group-hover:text-green-700">New Crop Plan</span>
                            </Link>
                            <Link to="/disease-detection" className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-green-50 hover:text-green-700 border border-transparent hover:border-green-200 transition group">
                                <svg className="h-8 w-8 text-gray-400 group-hover:text-green-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                                <span className="text-sm font-medium text-center text-gray-700 group-hover:text-green-700">Scan Plant</span>
                            </Link>
                            <Link to="/market" className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-green-50 hover:text-green-700 border border-transparent hover:border-green-200 transition group">
                                <svg className="h-8 w-8 text-gray-400 group-hover:text-green-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/></svg>
                                <span className="text-sm font-medium text-center text-gray-700 group-hover:text-green-700">Market Prices</span>
                            </Link>
                            <button className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-green-50 hover:text-green-700 border border-transparent hover:border-green-200 transition group">
                                <svg className="h-8 w-8 text-gray-400 group-hover:text-green-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                                <span className="text-sm font-medium text-center text-gray-700 group-hover:text-green-700">Log Work</span>
                            </button>
                        </div>
                    </div>

                    {/* Alerts Panel */}
                    <div className="bg-red-50 rounded-xl shadow-sm border border-red-100 p-6">
                        <div className="flex items-center mb-4 text-red-700">
                            <svg className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                            <h2 className="text-lg font-bold">Alerts in Your Area</h2>
                        </div>
                        <ul className="space-y-3">
                            <li className="bg-white p-3 rounded-lg shadow-sm border border-red-200 text-sm">
                                <span className="font-semibold text-red-800">Early Blight Alert:</span> 12 farms in {user?.district} reported tomato blight this week.
                            </li>
                            <li className="bg-white p-3 rounded-lg shadow-sm border border-yellow-200 text-sm">
                                <span className="font-semibold text-yellow-800">Weather Warning:</span> Heavy rainfall expected in the next 48 hours. Secure harvested crops.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Dashboard;
