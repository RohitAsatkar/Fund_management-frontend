import React from 'react';
import { ArrowUpRight, ArrowDownLeft, Filter, Download } from 'lucide-react';

const Transactions = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-700">
                    <Download size={20} />
                    Export CSV
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                {/* Filters */}
                <div className="p-4 border-b border-gray-100 flex gap-4 overflow-x-auto">
                    <button className="px-4 py-2 rounded-lg bg-gray-900 text-white font-medium text-sm">All</button>
                    <button className="px-4 py-2 rounded-lg hover:bg-gray-50 text-gray-600 font-medium text-sm">Deposits</button>
                    <button className="px-4 py-2 rounded-lg hover:bg-gray-50 text-gray-600 font-medium text-sm">Withdrawals</button>
                    <button className="px-4 py-2 rounded-lg hover:bg-gray-50 text-gray-600 font-medium text-sm">Interest</button>
                    <button className="ml-auto flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-700">
                        <Filter size={16} />
                        Filter
                    </button>
                </div>

                {/* List */}
                <div className="divide-y divide-gray-100">
                    {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                        <div key={i} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between group">
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${i % 2 === 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                    {i % 2 === 0 ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">{i % 2 === 0 ? 'Deposit via Bank Transfer' : 'Withdrawal to Chase Bank'}</h4>
                                    <p className="text-sm text-gray-500">Oct 24, 2025 • 10:42 AM</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className={`font-bold ${i % 2 === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                                    {i % 2 === 0 ? '+' : '-'}$1,250.00
                                </p>
                                <p className="text-xs font-medium px-2 py-1 rounded-full bg-green-100 text-green-700 inline-block mt-1">
                                    Completed
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Transactions;
