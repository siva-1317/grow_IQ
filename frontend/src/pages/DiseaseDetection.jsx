import React, { useState } from 'react';
import Layout from '../components/Layout';
import api from '../services/api';

const DiseaseDetection = () => {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const onFileChange = (e) => {
        if(e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setPreview(URL.createObjectURL(e.target.files[0]));
            setResult(null);
        }
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        if(!file) return;

        setLoading(true);
        setError(null);

        const formData = new FormData();
        formData.append('image', file);
        formData.append('crop', 'Tomato'); // Dummy value or let user select

        try {
            const res = await api.post('/disease/detect', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            if(res.data.success) {
                setResult(res.data.data);
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to analyze photo');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="max-w-4xl mx-auto">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">Plant Health Scanner</h1>
                    <p className="text-gray-500 text-sm">Upload a clear photo of the affected leaf for AI diagnosis.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Upload Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
                        <form onSubmit={onSubmit} className="flex flex-col items-center">
                            <label className={`w-full h-80 flex flex-col items-center justify-center border-2 border-dashed rounded-xl cursor-pointer transition-colors ${preview ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-green-400 bg-gray-50'}`}>
                                {preview ? (
                                    <div className="relative w-full h-full p-2">
                                        <img src={preview} alt="Preview" className="w-full h-full object-contain rounded-lg shadow-sm" />
                                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-lg">
                                            <span className="text-white font-bold bg-black bg-opacity-60 px-4 py-2 rounded-full">Change Photo</span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6 text-gray-500">
                                        <svg className="w-12 h-12 mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                        <p className="mb-2 text-sm"><span className="font-semibold text-green-600">Click to capture</span> or drag and drop</p>
                                        <p className="text-xs">PNG, JPG or JPEG (MAX. 5MB)</p>
                                    </div>
                                )}
                                <input type="file" className="hidden" accept="image/*" capture="environment" onChange={onFileChange} />
                            </label>

                            {error && <div className="mt-4 text-red-600 text-sm bg-red-50 p-3 rounded w-full border border-red-100">{error}</div>}

                            <button type="submit" disabled={!file || loading} className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg shadow transition disabled:opacity-50 flex justify-center items-center">
                                {loading && (
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                )}
                                {loading ? 'Analysing your plant...' : 'Analyse Photo'}
                            </button>
                        </form>
                        
                        <div className="mt-6 border-t pt-4">
                            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Supported Crops</h4>
                            <div className="flex flex-wrap gap-2">
                                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">Tomato</span>
                                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">Potato</span>
                                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">Corn</span>
                                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">Rice</span>
                                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">Sugarcane</span>
                            </div>
                        </div>
                    </div>

                    {/* Result Section */}
                    <div>
                        {result ? (
                            <div className="bg-white rounded-xl shadow-lg border border-green-500 overflow-hidden animate-fade-in-up">
                                <div className={`p-4 ${result.severityLevel === 'High' ? 'bg-red-500' : result.severityLevel === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'} text-white`}>
                                    <div className="flex justify-between items-center hidden">
                                        <span className="font-bold text-sm uppercase tracking-wider">Diagnosis Complete</span>
                                    </div>
                                    <h2 className="text-3xl font-extrabold mt-1">{result.diseaseName}</h2>
                                </div>
                                
                                <div className="p-6">
                                    <div className="flex items-center mb-6">
                                        <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold border-4" style={{
                                            borderColor: result.confidencePercentage > 80 ? '#22c55e' : result.confidencePercentage > 50 ? '#eab308' : '#ef4444',
                                            color: result.confidencePercentage > 80 ? '#16a34a' : result.confidencePercentage > 50 ? '#ca8a04' : '#dc2626'
                                        }}>
                                            {Math.round(result.confidencePercentage)}%
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">AI Confidence</p>
                                            <p className="text-gray-900 font-medium">Model certainty score</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                                            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Severity & Impact</h3>
                                            <div className="flex justify-between items-center mb-1">
                                                <span className="font-medium text-gray-800">Infection Level</span>
                                                <span className={`font-bold ${result.severityLevel === 'High' ? 'text-red-600' : result.severityLevel === 'Medium' ? 'text-yellow-600' : 'text-green-600'}`}>{result.severityLevel}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-medium text-gray-800">Est. Yield Loss</span>
                                                <span className="font-bold text-red-600">{result.estimatedYieldLossPercentage}%</span>
                                            </div>
                                        </div>

                                        <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                                            <h3 className="text-xs font-bold text-green-700 uppercase tracking-wider mb-2 flex items-center">
                                                <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                                                Recommended Treatment
                                            </h3>
                                            <p className="font-bold text-gray-900">{result.recommendedTreatment}</p>
                                            <p className="text-sm text-gray-600 mt-1">{result.applicationMethod}</p>
                                        </div>
                                    </div>

                                    <div className="mt-6 flex items-start p-3 bg-red-50 border border-red-100 rounded-lg">
                                        <svg className="w-5 h-5 text-red-500 mr-2 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                                        <p className="text-sm text-red-700 font-medium">12 farms in your district reported this disease this week.</p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 h-full min-h-[400px] flex flex-col items-center justify-center p-8 text-center">
                                <div className="p-4 bg-white rounded-full shadow-sm mb-4">
                                    <svg className="w-10 h-10 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                </div>
                                <h3 className="text-lg font-bold text-gray-800 mb-2">Waiting for Scan</h3>
                                <p className="text-gray-500 text-sm max-w-xs">Upload an image of your plant leaf to receive AI diagnosis, severity level, and treatment plan.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default DiseaseDetection;
