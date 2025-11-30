import React from 'react';
import { Search, Filter, Download, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

const TransactionLogs = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Transaction Logs</h1>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-700">
                    <Download size={20} />
                    Export All
                </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search by transaction ID, user, or amount..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                        <Filter size={20} className="text-gray-500" />
                        <span className="text-gray-700">Filter</span>
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="pb-4 font-medium text-gray-500">Transaction ID</th>
                                <th className="pb-4 font-medium text-gray-500">User</th>
                                <th className="pb-4 font-medium text-gray-500">Type</th>
                                <th className="pb-4 font-medium text-gray-500">Amount</th>
                                <th className="pb-4 font-medium text-gray-500">Date</th>
                                <th className="pb-4 font-medium text-gray-500">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                                <tr key={i} className="group hover:bg-gray-50 transition-colors">
                                    <td className="py-4 text-sm font-mono text-gray-500">#TRX-8392-{i}</td>
                                    <td className="py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold">JD</div>
                                            <span className="font-medium text-gray-900">John Doe</span>
                                        </div>
                                    </td>
                                    <td className="py-4">
                                        <div className="flex items-center gap-2">
                                            {i % 2 === 0 ? (
                                                <ArrowDownLeft size={16} className="text-green-600" />
                                            ) : (
                                                <ArrowUpRight size={16} className="text-red-600" />
                                            )}
                                            <span className="text-gray-700">{i % 2 === 0 ? 'Deposit' : 'Withdrawal'}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 font-medium text-gray-900">${(1000 * i).toLocaleString()}</td>
                                    <td className="py-4 text-gray-500">Oct 24, 2025</td>
                                    <td className="py-4">
                                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">Completed</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-6 flex justify-between items-center border-t border-gray-100 pt-4">
                    <p className="text-sm text-gray-500">Showing 8 of 1,234 transactions</p>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm disabled:opacity-50" disabled>Previous</button>
                        <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TransactionLogs;
