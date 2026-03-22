import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';

const CropCountCalculator = () => {
    // Dummy state simulating a fetched crop plan
    const [plan] = useState({
        selectedCrop: 'Tomato',
        landAreaAcres: 2.5
    });

    const defaultSpacings = {
        Tomato: { row: 60, plant: 45, unit: 'seedlings' },
        Paddy: { row: 20, plant: 15, unit: 'kg' },
        Sugarcane: { row: 90, plant: 30, unit: 'setts' },
        Banana: { row: 180, plant: 180, unit: 'suckers' },
        Groundnut: { row: 30, plant: 10, unit: 'kg' }
    };

    const initialSpacing = defaultSpacings[plan.selectedCrop] || { row: 50, plant: 50, unit: 'seeds' };

    const [rowSpacingCm, setRowSpacingCm] = useState(initialSpacing.row);
    const [plantSpacingCm, setPlantSpacingCm] = useState(initialSpacing.plant);
    const [results, setResults] = useState(null);

    useEffect(() => {
        calculate();
        // eslint-disable-next-line
    }, [rowSpacingCm, plantSpacingCm, plan.landAreaAcres]);

    const calculate = () => {
        if (!rowSpacingCm || !plantSpacingCm) return;
        
        // 1 Acre = 4046.86 sq meters = 40,468,600 sq cm
        const areaSqCm = plan.landAreaAcres * 40468600;
        const areaPerPlantSqCm = rowSpacingCm * plantSpacingCm;
        const totalPlants = Math.floor(areaSqCm / areaPerPlantSqCm);
        const plantsPerAcre = Math.floor(totalPlants / plan.landAreaAcres);

        let seedsRequired = totalPlants;
        let seedTypeLabel = "Seeds/Seedlings Required";
        
        if(plan.selectedCrop === 'Paddy') {
            seedsRequired = (plan.landAreaAcres * 20).toFixed(1) + " kg"; // rule of thumb
            seedTypeLabel = "Seed Required (kg)";
        } else if (plan.selectedCrop === 'Groundnut') {
            seedsRequired = (plan.landAreaAcres * 40).toFixed(1) + " kg"; // rule of thumb
            seedTypeLabel = "Seed Pods Required (kg)";
        } else {
            // Add 10% buffer for mortality
            seedsRequired = Math.floor(totalPlants * 1.1).toLocaleString() + ` ${initialSpacing.unit}`;
        }

        setResults({
            plantsPerAcre: plantsPerAcre.toLocaleString(),
            totalPlants: totalPlants.toLocaleString(),
            seedsRequired,
            seedTypeLabel,
            estSeedCost: "₹" + (plan.landAreaAcres * 3000).toLocaleString() // dummy cost
        });
    };

    return (
        <Layout>
            <div className="max-w-4xl mx-auto">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">Crop Count Calculator</h1>
                    <p className="text-gray-500 text-sm">Determine exactly how many plants and seeds you need.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Inputs panel */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Spacing Details</h2>
                        
                        <div className="bg-gray-50 p-4 rounded-lg mb-6">
                            <div className="flex justify-between mb-2">
                                <span className="text-sm font-medium text-gray-500">Selected Crop</span>
                                <span className="text-sm font-bold text-gray-900">{plan.selectedCrop}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm font-medium text-gray-500">Land Area</span>
                                <span className="text-sm font-bold text-gray-900">{plan.landAreaAcres} Acres</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Row Spacing (cm)</label>
                                <input type="number" value={rowSpacingCm} onChange={e => setRowSpacingCm(Number(e.target.value))} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Plant to Plant Spacing (cm)</label>
                                <input type="number" value={plantSpacingCm} onChange={e => setPlantSpacingCm(Number(e.target.value))} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500" />
                            </div>
                        </div>

                        <div className="mt-8 pt-4 border-t border-gray-100">
                            <h3 className="text-sm font-bold text-gray-700 mb-3">Standard Spacing Guide</h3>
                            <div className="overflow-x-auto text-xs">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-3 py-2 text-left font-medium text-gray-500">Crop</th>
                                            <th className="px-3 py-2 text-left font-medium text-gray-500">Row (cm)</th>
                                            <th className="px-3 py-2 text-left font-medium text-gray-500">Plant (cm)</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-100">
                                        {Object.entries(defaultSpacings).map(([key, val]) => (
                                            <tr key={key}>
                                                <td className="px-3 py-2 font-medium text-gray-800">{key}</td>
                                                <td className="px-3 py-2 text-gray-600">{val.row}</td>
                                                <td className="px-3 py-2 text-gray-600">{val.plant}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Results panel */}
                    <div className="space-y-6">
                        {results && (
                            <div className="bg-green-700 rounded-xl shadow-lg border border-green-800 p-6 text-white text-center">
                                <h3 className="text-green-200 text-sm font-semibold uppercase tracking-wide mb-1">Total Plants Recommended</h3>
                                <p className="text-5xl font-bold my-2">{results.totalPlants}</p>
                                <p className="text-green-200 text-sm">{results.plantsPerAcre} plants per Acre</p>
                            </div>
                        )}

                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <h2 className="text-lg font-bold text-gray-800 px-6 py-4 border-b bg-gray-50">Resources Required</h2>
                            <div className="divide-y divide-gray-100">
                                <div className="p-4 flex justify-between items-center hover:bg-gray-50">
                                    <div className="flex items-center">
                                        <div className="h-10 w-10 rounded bg-green-100 flex items-center justify-center text-green-600 mr-4">
                                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
                                        </div>
                                        <span className="font-medium text-gray-700">{results?.seedTypeLabel}</span>
                                    </div>
                                    <span className="text-lg font-bold text-gray-900">{results?.seedsRequired}</span>
                                </div>
                                <div className="p-4 flex justify-between items-center hover:bg-gray-50">
                                    <div className="flex items-center">
                                        <div className="h-10 w-10 rounded bg-blue-100 flex items-center justify-center text-blue-600 mr-4">
                                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                        </div>
                                        <span className="font-medium text-gray-700">Estimated Seed Cost</span>
                                    </div>
                                    <span className="text-lg font-bold text-gray-900">{results?.estSeedCost}</span>
                                </div>
                            </div>
                        </div>

                        {/* Visual grid representation */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-sm font-bold text-gray-800 mb-4">Spacing Diagram</h3>
                            <div className="relative border-2 border-dashed border-gray-200 rounded-lg p-8 flex items-center justify-center bg-gray-50 h-48">
                                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-gray-500 whitespace-nowrap">
                                    Row Spacing: {rowSpacingCm} cm ↔
                                </div>
                                <div className="absolute left-2 top-1/2 transform -translate-y-1/2 -rotate-90 text-xs font-semibold text-gray-500 whitespace-nowrap origin-center">
                                    Plant: {plantSpacingCm} cm ↕
                                </div>
                                <div className="grid grid-cols-3 grid-rows-3 gap-6">
                                    {[...Array(9)].map((_, i) => (
                                        <div key={i} className="h-4 w-4 rounded-full bg-green-500 shadow-sm border-2 border-green-700"></div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default CropCountCalculator;
