import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
        { name: 'Crop Planning', path: '/crop-plans', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
        { name: 'Disease Detection', path: '/disease-detection', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' },
        { name: 'Market Prices', path: '/market', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
        { name: 'Profile', path: '/profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' }
    ];

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
            {/* Sidebar Desktop */}
            <aside className="hidden w-64 md:flex flex-col bg-green-800 text-white shadow-xl transition-all duration-300">
                <div className="h-16 flex items-center justify-center border-b border-green-700 bg-green-900">
                    <h1 className="text-2xl font-bold tracking-wider">AgriSystem</h1>
                </div>
                <nav className="flex-1 overflow-y-auto py-4">
                    <ul className="space-y-1">
                        {navItems.map(item => {
                            const active = location.pathname.startsWith(item.path);
                            return (
                                <li key={item.path}>
                                    <Link to={item.path} className={`flex items-center px-6 py-3 transition-colors ${active ? 'bg-green-700 border-l-4 border-green-400' : 'hover:bg-green-700 hover:text-green-100 text-green-50'}`}>
                                        <svg className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                                        </svg>
                                        {item.name}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </nav>
                <div className="p-4 border-t border-green-700">
                    <button onClick={logout} className="flex items-center w-full px-4 py-2 hover:bg-green-700 rounded transition text-green-100">
                        <svg className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden relative">
                {/* Header */}
                <header className="h-16 bg-white shadow-sm flex items-center justify-between px-4 sm:px-6 lg:px-8 z-10">
                    <div className="flex items-center md:hidden">
                        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-500 hover:text-green-600 focus:outline-none">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        <h1 className="ml-3 text-xl font-bold text-green-700">AgriSystem</h1>
                    </div>
                    
                    {/* User profile section */}
                    <div className="ml-auto flex items-center gap-4">
                        <div className="flex flex-col text-right hidden sm:block">
                            <span className="text-sm font-semibold text-gray-800">{user?.fullName}</span>
                            <span className="text-xs text-gray-500">{user?.village}, {user?.district}</span>
                        </div>
                        <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold border-2 border-green-500 shadow-sm cursor-pointer hover:bg-green-200 transition">
                            {user?.fullName?.charAt(0) || 'U'}
                        </div>
                    </div>
                </header>

                {/* Mobile Menu Overlay */}
                {isMobileMenuOpen && (
                    <div className="md:hidden absolute inset-0 z-20 bg-gray-800 bg-opacity-75" onClick={() => setIsMobileMenuOpen(false)}>
                        <div className="w-64 bg-green-800 h-full shadow-2xl flex flex-col pt-5" onClick={e => e.stopPropagation()}>
                            <div className="px-6 flex items-center justify-between mb-5">
                                <span className="text-2xl font-bold text-white tracking-wide">Menu</span>
                                <button onClick={() => setIsMobileMenuOpen(false)} className="text-green-200">
                                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                            <nav className="flex-1 overflow-y-auto">
                                <ul className="space-y-1">
                                    {navItems.map(item => (
                                        <li key={item.path}>
                                            <Link onClick={() => setIsMobileMenuOpen(false)} to={item.path} className="flex items-center px-6 py-3 text-green-50 hover:bg-green-700">
                                                <svg className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                                                </svg>
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </div>
                    </div>
                )}

                {/* Main scrollable view */}
                <main className="flex-1 overflow-y-auto bg-gray-50 p-4 sm:p-6 lg:p-8">
                    <div className="max-w-7xl mx-auto animate-fade-in-up">
                        {children}
                    </div>
                </main>
            </div>

            <style jsx="true">{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fadeInUp 0.4s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default Layout;
