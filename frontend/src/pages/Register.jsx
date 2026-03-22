import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        fullName: '', phone: '', password: '', 
        village: '', district: '', state: '', 
        preferredLanguage: 'English'
    });
    const [error, setError] = useState(null);
    const [loadingState, setLoadingState] = useState(false);

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setError(null);
        setLoadingState(true);
        
        try {
            const res = await register(formData);
            if (res.success) {
                navigate('/dashboard');
            } else {
                setError(res.error || 'Registration failed');
            }
        } catch (err) {
            setError(err.response?.data?.error || 'An error occurred during registration');
        } finally {
            setLoadingState(false);
        }
    };

    const districts = [
        "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore",
        "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kanchipuram",
        "Kanyakumari", "Karur", "Krishnagiri", "Madurai", "Nagapattinam",
        "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram",
        "Ranipet", "Salem", "Sivaganga", "Tenkasi", "Thanjavur", "Theni",
        "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur", 
        "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore",
        "Viluppuram", "Virudhunagar"
    ];

    return (
        <div className="flex min-h-screen items-center justify-center bg-green-50 py-12 px-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg border border-green-100">
                <div className="text-center mb-6">
                    <h1 className="text-3xl font-bold text-green-700 mb-2">Join AgriSystem</h1>
                    <p className="text-gray-500">Create your smart farming account</p>
                </div>
                
                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm border border-red-200">
                        {error}
                    </div>
                )}
                
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input type="text" name="fullName" value={formData.fullName} onChange={onChange} required
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition" placeholder="Raman Swamy" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <input type="tel" name="phone" value={formData.phone} onChange={onChange} pattern="\d{10}" required
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition" placeholder="10 digits" />
                        </div>
                        <div className="col-span-1 md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <input type="password" name="password" value={formData.password} onChange={onChange} required minLength="6"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition" placeholder="Min 6 characters" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                            <input type="text" name="state" value={formData.state} onChange={onChange} required
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition" placeholder="Tamil Nadu" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">District</label>
                            <select name="district" value={formData.district} onChange={onChange} required
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition bg-white">
                                <option value="" disabled>Select District</option>
                                {districts.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>
                        <div className="col-span-1 md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Village</label>
                            <input type="text" name="village" value={formData.village} onChange={onChange} required
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition" placeholder="Your village name" />
                        </div>
                        <div className="col-span-1 md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Language</label>
                            <div className="flex gap-4">
                                <label className="flex items-center">
                                    <input type="radio" name="preferredLanguage" value="English" checked={formData.preferredLanguage === 'English'} onChange={onChange} className="text-green-600 focus:ring-green-500" />
                                    <span className="ml-2 text-sm text-gray-700">English</span>
                                </label>
                                <label className="flex items-center">
                                    <input type="radio" name="preferredLanguage" value="Tamil" checked={formData.preferredLanguage === 'Tamil'} onChange={onChange} className="text-green-600 focus:ring-green-500" />
                                    <span className="ml-2 text-sm text-gray-700">தமிழ்</span>
                                </label>
                            </div>
                        </div>
                    </div>
                    
                    <button type="submit" disabled={loadingState}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md transition duration-200 disabled:opacity-70 mt-4 flex justify-center"
                    >
                        {loadingState ? (
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : 'Register Account'}
                    </button>
                </form>
                
                <div className="mt-6 text-center text-sm text-gray-600">
                    Already have an account? <Link to="/login" className="text-green-600 hover:underline font-medium">Log in</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
