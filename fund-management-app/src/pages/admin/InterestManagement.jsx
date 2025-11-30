import React from 'react';
import { TrendingUp, Plus, Calendar } from 'lucide-react';

const InterestManagement = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Interest Management</h1>
                <button className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center gap-2">
                    <Plus size={20} />
                    Set New Rate
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                            <TrendingUp size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Current Interest Rate</p>
                            <h3 className="text-2xl font-bold text-gray-900">5.2%</h3>
                        </div>
                    </div>
                    <p className="text-sm text-gray-500">Effective since Oct 01, 2025</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                            <Calendar size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Next Payout Date</p>
                            <h3 className="text-2xl font-bold text-gray-900">Nov 01, 2025</h3>
                        </div>
                    </div>
                    <p className="text-sm text-gray-500">In 2 days</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Interest Rate History</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="pb-4 font-medium text-gray-500">Effective Date</th>
                                <th className="pb-4 font-medium text-gray-500">Rate</th>
                                <th className="pb-4 font-medium text-gray-500">Status</th>
                                <th className="pb-4 font-medium text-gray-500">Set By</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {[1, 2, 3].map((i) => (
                                <tr key={i} className="group hover:bg-gray-50 transition-colors">
                                    <td className="py-4 text-gray-900">Oct 01, 2025</td>
                                    <td className="py-4 font-bold text-gray-900">5.2%</td>
                                    <td className="py-4">
                                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">Active</span>
                                    </td>
                                    <td className="py-4 text-gray-500">Admin User</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default InterestManagement;
