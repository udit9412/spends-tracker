// frontend/src/pages/ForgotPasswordPage.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, ArrowLeft, CheckCircle2 } from 'lucide-react';

/**
 * Template: Tailwind UI "Simple Centered" Forgot Password
 */

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 800));
            setIsSuccess(true);
        } catch (err) {
            setError('Something went wrong. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
                <h2 className="mt-6 text-3xl font-extrabold text-slate-900 tracking-tight">
                    Reset password
                </h2>
                <p className="mt-2 text-sm text-slate-600 max-w-sm mx-auto">
                    We'll send you a secure link to your registered email to reset your credentials.
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow-sm sm:rounded-xl sm:px-10 border border-slate-200">
                    {!isSuccess ? (
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            {error && (
                                <div className="rounded-lg bg-red-50 p-4 border border-red-100">
                                    <p className="text-sm font-medium text-red-800">{error}</p>
                                </div>
                            )}

                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-slate-700">
                                    Email Address
                                </label>
                                <div className="mt-1.5">
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="block w-full appearance-none rounded-lg border border-slate-300 px-3 py-2.5 placeholder-slate-400 shadow-sm focus:border-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-600 sm:text-sm bg-white"
                                        placeholder="you@domain.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex w-full justify-center rounded-lg border border-transparent bg-indigo-600 py-2.5 px-4 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 disabled:opacity-50 transition-all"
                                >
                                    {isSubmitting ? (
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    ) : (
                                        'Send reset link'
                                    )}
                                </button>
                            </div>
                        </form>
                    ) : (
                        <div className="text-center py-4">
                            <div className="flex justify-center text-green-500 mb-4">
                                <CheckCircle2 className="h-12 w-12" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2 tracking-tight">Email Sent</h3>
                            <p className="text-slate-600 mb-8 max-w-xs mx-auto text-sm leading-relaxed">
                                Instructions for resetting your password have been sent to <span className="text-slate-900 font-semibold">{email}</span>.
                            </p>
                            <button
                                onClick={() => setIsSuccess(false)}
                                className="text-indigo-600 hover:text-indigo-500 text-sm font-bold transition-colors"
                            >
                                Try a different email
                            </button>
                        </div>
                    )}

                    <div className="mt-8 pt-6 border-t border-slate-100">
                        <Link to="/login" className="flex items-center justify-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors">
                            <ArrowLeft size={16} />
                            Return to login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;
