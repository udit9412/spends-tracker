// frontend/src/pages/LandingPage.jsx
import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Zap, Database, ArrowRight } from 'lucide-react';

const LandingPage = () => {
    const { user, loading } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!loading && user) {
            navigate('/home');
        }
    }, [user, loading, navigate]);

    return (
        <div className="min-h-screen bg-white font-sans">
            {/* Simple Nav */}
            <nav className="border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="text-xl font-bold text-indigo-600 tracking-tight">GmailReader</div>
                        <div className="flex gap-4">
                            <Link to="/login" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">Log in</Link>
                            <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors">Sign up</Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <main className="py-20 lg:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight sm:text-6xl mb-6">
                        Automate your expense tracking <br />
                        <span className="text-indigo-600">from your inbox.</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-xl text-gray-500 mb-10">
                        Securely extracts transaction data from your Gmail and syncs it directly to your Google Sheets. No manual entry, ever.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link to="/register" className="flex items-center bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/20">
                            Get started for free
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </div>
                </div>

                {/* Features */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
                    <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
                        <div className="text-center p-6 bg-gray-50 rounded-2xl border border-gray-100">
                            <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-xl text-indigo-600 mb-6">
                                <ShieldCheck className="h-6 w-6" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Secure & Private</h3>
                            <p className="text-gray-600 text-sm">We use Google OAuth to ensure your data stays private and secure.</p>
                        </div>
                        <div className="text-center p-6 bg-gray-50 rounded-2xl border border-gray-100">
                            <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-xl text-indigo-600 mb-6">
                                <Zap className="h-6 w-6" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">AI-Powered</h3>
                            <p className="text-gray-600 text-sm">Intelligent extraction models parse banks, subscriptions, and receipts.</p>
                        </div>
                        <div className="text-center p-6 bg-gray-50 rounded-2xl border border-gray-100">
                            <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-xl text-indigo-600 mb-6">
                                <Database className="h-6 w-6" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Live Sync</h3>
                            <p className="text-gray-600 text-sm">Direct integration with Google Sheets for real-time dashboard updates.</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LandingPage;
