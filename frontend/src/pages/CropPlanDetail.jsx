import React, { useState } from 'react';
import Layout from '../components/Layout';
import { useParams, Link } from 'react-router-dom';

const CropPlanDetail = () => {
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState('Yield');

    return (
        <Layout>
            <div className="max-w-6xl mx-auto">
                {/* Header Profile Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
                    <div className="bg-green-700 px-6 py-4 flex justify-between items-center text-white">
                        <div>
                            <span className="bg-green-600 text-green-100 px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider mb-2 inline-block shadow-sm border border-green-500">Plan #{id.substring(0, 6)}</span>
                            <h1 className="text-3xl font-bold">Tomato Cultivation</h1>
                        </div>
                        <div className="text-right">
                            <p className="text-green-200 text-sm font-medium">Status</p>
                            <p className="font-bold text-xl flex items-center justify-end">
                                <span className="w-3 h-3 bg-yellow-400 rounded-full mr-2 shadow-sm animate-pulse"></span>
                                Growing
                            </p>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100 border-b border-gray-100">
                        <div className="p-4 text-center hover:bg-gray-50 transition">
                            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Land Area</p>
                            <p className="text-xl font-bold text-gray-900">2.5 Acres</p>
                        </div>
                        <div className="p-4 text-center hover:bg-gray-50 transition">
                            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Season</p>
                            <p className="text-xl font-bold text-gray-900">Kharif '26</p>
                        </div>
                        <div className="p-4 text-center hover:bg-gray-50 transition">
                            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Days since plant</p>
                            <p className="text-xl font-bold text-green-600">45 Days</p>
                        </div>
                        <div className="p-4 text-center hover:bg-gray-50 transition">
                            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Total Budget</p>
                            <p className="text-xl font-bold text-gray-900">₹50,000</p>
                        </div>
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div className="border-b border-gray-200 mb-6 bg-white rounded-t-xl px-4 pt-4 sticky top-0 z-10">
                    <nav className="-mb-px flex space-x-8">
                        {['Yield', 'Investment', 'Worklog', 'Waste'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`${activeTab === tab ? 'border-green-500 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm transition`}
                            >
                                {tab}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Tab Content */}
                <div className="animate-fade-in-up">
                    {activeTab === 'Yield' && (
                        <div className="space-y-6">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-xl font-bold text-gray-800">Yield Prediction Tool</h2>
                                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-green-700 transition text-sm">Predict with ML</button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <h3 className="text-sm font-bold text-gray-700 mb-3 border-b pb-2">Sample Points</h3>
                                        <div className="space-y-3">
                                            <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-200">
                                                <span className="font-medium text-gray-700">NW Corner (1m²)</span>
                                                <span className="font-bold text-gray-900 bg-white px-3 py-1 rounded shadow-sm">4.2 kg</span>
                                            </div>
                                            <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-200">
                                                <span className="font-medium text-gray-700">Center (1m²)</span>
                                                <span className="font-bold text-gray-900 bg-white px-3 py-1 rounded shadow-sm">4.5 kg</span>
                                            </div>
                                            <button className="w-full border-2 border-dashed border-gray-300 text-gray-500 font-medium rounded-lg p-3 hover:border-green-500 hover:text-green-600 transition">
                                                + Add Sample Point
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-center p-6 bg-gradient-to-b from-green-50 to-white rounded-xl border border-green-100">
                                        <div className="text-center">
                                            <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Estimated Total Harvest</p>
                                            <p className="text-6xl font-extrabold text-green-600 mb-4">4,520 <span className="text-2xl text-gray-400 font-medium">kg</span></p>
                                            <div className="inline-flex bg-green-100 text-green-800 rounded-full px-4 py-1.5 text-sm font-medium border border-green-200 shadow-sm">
                                                Confidence Range: 4,100 - 4,900 kg
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Investment' && (
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-gray-800">Investment Tracker</h2>
                                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-blue-700 transition text-sm">+ Add Expense</button>
                            </div>
                            
                            {/* Budget Progress */}
                            <div className="mb-8 bg-gray-50 p-5 rounded-lg border border-gray-200 text-sm">
                                <div className="flex justify-between font-bold text-gray-800 mb-2">
                                    <span>Spent: ₹24,500</span>
                                    <span>Budget: ₹50,000</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-3">
                                    <div className="bg-blue-600 h-3 rounded-full shadow-sm" style={{ width: '49%' }}></div>
                                </div>
                                <p className="text-right text-gray-500 mt-2 font-medium">49% of budget used</p>
                            </div>

                            <table className="min-w-full">
                                <thead className="border-b border-gray-200">
                                    <tr>
                                        <th className="text-left py-3 text-xs font-bold text-gray-500 uppercase">Date</th>
                                        <th className="text-left py-3 text-xs font-bold text-gray-500 uppercase">Category</th>
                                        <th className="text-left py-3 text-xs font-bold text-gray-500 uppercase">Description</th>
                                        <th className="text-right py-3 text-xs font-bold text-gray-500 uppercase">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    <tr>
                                        <td className="py-4 text-sm font-medium text-gray-900">12 Oct 2026</td>
                                        <td className="py-4 text-sm text-gray-500"><span className="bg-purple-100 text-purple-800 px-2.5 py-1 rounded text-xs font-semibold">Fertilizer</span></td>
                                        <td className="py-4 text-sm text-gray-600">NPK 20:20:20 (5 bags)</td>
                                        <td className="py-4 text-sm text-right font-bold text-gray-900">₹6,000</td>
                                    </tr>
                                    <tr>
                                        <td className="py-4 text-sm font-medium text-gray-900">01 Oct 2026</td>
                                        <td className="py-4 text-sm text-gray-500"><span className="bg-yellow-100 text-yellow-800 px-2.5 py-1 rounded text-xs font-semibold">Labour</span></td>
                                        <td className="py-4 text-sm text-gray-600">Weeding (4 workers)</td>
                                        <td className="py-4 text-sm text-right font-bold text-gray-900">₹2,400</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'Worklog' && (
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-gray-800">Daily Work Log</h2>
                                <button className="bg-gray-800 text-white px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-gray-900 transition text-sm">+ Log Activity</button>
                            </div>
                            <div className="border-l-2 border-green-200 ml-4 pl-6 space-y-8 relative py-2">
                                <div className="relative">
                                    <div className="absolute -left-9 bg-green-500 h-6 w-6 rounded-full border-4 border-white shadow"></div>
                                    <p className="text-sm font-bold text-gray-500 mb-1">Today</p>
                                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
                                        <h4 className="font-bold text-gray-800 text-lg">Pesticide Spraying</h4>
                                        <p className="text-sm text-gray-600 mt-1">Sprayed Neem oil to control aphids. Took 4 hours with 2 workers.</p>
                                    </div>
                                </div>
                                <div className="relative">
                                    <div className="absolute -left-9 bg-gray-300 h-6 w-6 rounded-full border-4 border-white shadow"></div>
                                    <p className="text-sm font-bold text-gray-500 mb-1">2 Days Ago</p>
                                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
                                        <h4 className="font-bold text-gray-800 text-lg">Irrigation</h4>
                                        <p className="text-sm text-gray-600 mt-1">Supplied water via borewell for 6 hours.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Waste' && (
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h2 className="text-xl font-bold text-gray-800 mb-2">Post-Harvest Waste Management</h2>
                            <p className="text-gray-500 mb-6 text-sm">Monetize or reuse your crop stalks and leaves.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-green-50 rounded-xl p-5 border border-green-100 border-l-4 border-l-green-500">
                                    <h3 className="font-bold text-green-800 text-lg mb-2">AI Suggestion: Bio-Composting</h3>
                                    <p className="text-sm text-green-700 mb-4">Tomato plant residue decomposes quickly and makes excellent green manure enriched with nitrogen.</p>
                                    <button className="text-sm font-bold bg-green-600 text-white py-1.5 px-4 rounded hover:bg-green-700 transition w-full">View Guide</button>
                                </div>
                                <div className="bg-yellow-50 rounded-xl p-5 border border-yellow-100 border-l-4 border-l-yellow-500">
                                    <h3 className="font-bold text-yellow-800 text-lg mb-2">Sell to Local Buyers</h3>
                                    <p className="text-sm text-yellow-700 mb-4">Green Energy Co. in your district buys dry organic waste at ₹3/kg for pellets.</p>
                                    <button className="text-sm font-bold bg-yellow-600 text-white py-1.5 px-4 rounded hover:bg-yellow-700 transition w-full">Contact Buyer</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
};

export default CropPlanDetail;
