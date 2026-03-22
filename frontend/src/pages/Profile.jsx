import React, { useContext } from 'react';
import Layout from '../components/Layout';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <Layout>
            <div className="max-w-4xl mx-auto space-y-6 animate-fade-in-up">
                <div className="flex justify-between items-end mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Farmer Profile</h1>
                        <p className="text-gray-500 text-sm mt-1">Manage your account and preferences.</p>
                    </div>
                    <button onClick={logout} className="text-red-600 hover:text-red-800 font-bold bg-red-50 px-4 py-2 rounded-lg transition">Logout</button>
                </div>

                {/* Profile Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                    <div className="flex items-center space-x-6">
                        <div className="h-24 w-24 rounded-full bg-green-100 flex items-center justify-center text-4xl text-green-700 font-bold border-4 border-green-500 shadow-sm shadow-green-200">
                            {user?.fullName?.charAt(0) || 'U'}
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">{user?.fullName}</h2>
                            <p className="text-gray-500 text-lg">{user?.phone}</p>
                            <span className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                Verified Member
                            </span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Farm Details */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-800 border-b pb-2 flex-grow border-gray-100">Farm Details</h3>
                            <button className="text-sm text-green-600 hover:text-green-800 font-medium">Edit</button>
                        </div>
                        <div className="space-y-4 text-sm mt-4">
                            <div className="flex justify-between">
                                <span className="text-gray-500 font-medium">Total Land</span>
                                <span className="text-gray-900 font-bold">{user?.totalLandAcres} Acres</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500 font-medium">Location</span>
                                <span className="text-gray-900 font-bold text-right">{user?.village},<br/>{user?.district}</span>
                            </div>
                        </div>
                    </div>

                    {/* App Settings */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2 border-gray-100">App Settings</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-gray-800">Push Notifications</p>
                                    <p className="text-xs text-gray-500">Alerts for weather & diseases</p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                                </label>
                            </div>
                            <div className="flex items-center justify-between pt-2">
                                <div>
                                    <p className="text-sm font-bold text-gray-800">Offline Mode (PWA)</p>
                                    <p className="text-xs text-gray-500">Save data for offline use</p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Profile;
