// frontend/src/components/GoogleConnectIntro.jsx
import React from 'react';
import { Mail, ShieldCheck, Zap, Layout, ArrowRight } from 'lucide-react';

const GoogleConnectIntro = () => {
    const handleConnect = async () => {
        // Redirect to backend OAuth endpoint
        window.location.href = '/api/auth/google';
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] bg-gray-50 px-4 sm:px-6 lg:px-8 rounded-xl border-2 border-dashed border-gray-200">
            <div className="max-w-2xl text-center">
                <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-full mb-6">
                    <Mail className="h-8 w-8 text-indigo-600" />
                </div>

                <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-4">
                    Connect your Google Account
                </h2>

                <p className="text-xl text-gray-500 mb-10">
                    To start tracking your expenses, we need to securely access your Gmail (to find receipts) and Google Sheets (to store your data).
                </p>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 mb-12">
                    <div className="flex flex-col items-center">
                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-white shadow-sm mb-4">
                            <Zap className="h-6 w-6 text-indigo-500" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">Auto-Reflect</h3>
                        <p className="mt-2 text-sm text-gray-500 text-center">Receipts from your email are automatically synced.</p>
                    </div>

                    <div className="flex flex-col items-center">
                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-white shadow-sm mb-4">
                            <Layout className="h-6 w-6 text-indigo-500" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">Custom Sheet</h3>
                        <p className="mt-2 text-sm text-gray-500 text-center">All data is saved in a Google Sheet you control.</p>
                    </div>

                    <div className="flex flex-col items-center">
                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-white shadow-sm mb-4">
                            <ShieldCheck className="h-6 w-6 text-indigo-500" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">Bank-Grade</h3>
                        <p className="mt-2 text-sm text-gray-500 text-center">We use secure Google OAuth to protect your data.</p>
                    </div>
                </div>

                <button
                    onClick={handleConnect}
                    className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 group"
                >
                    Connect Google Account
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <p className="mt-4 text-xs text-gray-400">
                    You can revoke access at any time from your Google Account settings.
                </p>
            </div>
        </div>
    );
};

export default GoogleConnectIntro;
