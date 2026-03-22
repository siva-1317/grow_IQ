import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({ phone: '', password: '' });
    const [error, setError] = useState(null);
    const [loadingState, setLoadingState] = useState(false);

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setError(null);
        setLoadingState(true);
        
        try {
            const res = await login(formData.phone, formData.password);
            if (res.success) {
                navigate('/dashboard');
            } else {
                setError(res.error || 'Login failed');
            }
        } catch (err) {
            setError(err.response?.data?.error || 'An error occurred during login');
        } finally {
            setLoadingState(false);
        }
    };

    return (
        <div className="flex h-screen items-center justify-center bg-green-50">
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-green-100">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-green-700 mb-2">AgriSystem</h1>
                    <p className="text-gray-500">Welcome back, Farmer!</p>
                </div>
                
                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm border border-red-200">
                        {error}
                    </div>
                )}
                
                <form onSubmit={onSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={onChange}
                            pattern="\d{10}"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                            placeholder="10 digit phone number"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={onChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                            placeholder="••••••••"
                        />
                    </div>
                    
                    <button
                        type="submit"
                        disabled={loadingState}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md transition duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center"
                    >
                        {loadingState ? (
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : 'Log In'}
                    </button>
                </form>
                
                <div className="mt-8 text-center text-sm text-gray-600">
                    New to AgriSystem? <Link to="/register" className="text-green-600 hover:underline font-medium">Create an account</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
