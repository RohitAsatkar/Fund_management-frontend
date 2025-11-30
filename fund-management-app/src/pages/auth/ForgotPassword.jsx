import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, ArrowLeft } from 'lucide-react';

const ForgotPassword = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate password reset request
        alert('Password reset link sent to your email');
    };

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-900">Forgot Password</h1>
                <p className="text-gray-500 mt-2">Enter your email to receive a reset link</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Email Address</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="email"
                            placeholder="you@example.com"
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                            required
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                >
                    Send Reset Link
                    <ArrowRight size={20} />
                </button>
            </form>

            <div className="text-center">
                <Link to="/login" className="text-gray-500 hover:text-gray-900 flex items-center justify-center gap-2 text-sm font-medium transition-colors">
                    <ArrowLeft size={16} />
                    Back to Login
                </Link>
            </div>
        </div>
    );
};

export default ForgotPassword;
