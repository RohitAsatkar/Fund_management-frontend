import React from 'react';
import { Check, X, Eye, Download } from 'lucide-react';

const FundApprovals = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Fund Approvals</h1>
                    <p className="text-gray-500">Manage deposit and withdrawal requests</p>
                </div>
                <div className="flex gap-2">
                    <select className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-primary">
                        <option>All Requests</option>
                        <option>Deposits</option>
                        <option>Withdrawals</option>
                    </select>
                    <select className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-primary">
                        <option>Pending</option>
                        <option>Approved</option>
                        <option>Rejected</option>
                    </select>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4 font-medium text-gray-500">Request ID</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Investor</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Type</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Amount</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Date</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Proof</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <tr key={i} className="group hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 text-sm font-mono text-gray-500">#REQ-2025-{100 + i}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">JD</div>
                                        <div>
                                            <p className="font-medium text-gray-900">John Doe</p>
                                            <p className="text-xs text-gray-500">john@example.com</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">Deposit</span>
                                </td>
                                <td className="px-6 py-4 font-medium text-gray-900">$5,000.00</td>
                                <td className="px-6 py-4 text-gray-500 text-sm">Oct 24, 2025</td>
                                <td className="px-6 py-4">
                                    <button className="flex items-center gap-1 text-gray-500 hover:text-primary transition-colors text-sm">
                                        <Download size={16} />
                                        Receipt.pdf
                                    </button>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <button className="p-1.5 rounded-lg text-green-600 hover:bg-green-50 transition-colors" title="Approve">
                                            <Check size={18} />
                                        </button>
                                        <button className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors" title="Reject">
                                            <X size={18} />
                                        </button>
                                        <button className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors" title="View Details">
                                            <Eye size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="px-6 py-4 border-t border-gray-100 flex justify-between items-center">
                    <p className="text-sm text-gray-500">Showing 6 of 24 requests</p>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm disabled:opacity-50" disabled>Previous</button>
                        <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FundApprovals;
