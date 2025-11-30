import React, { useState } from 'react';
import { Building, AlertCircle } from 'lucide-react';

const WithdrawFunds = () => {
    const [amount, setAmount] = useState('');

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Withdraw Funds</h1>
                <p className="text-gray-500">Withdraw money to your bank account</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 space-y-6">
                    {/* Balance Info */}
                    <div className="bg-blue-50 p-4 rounded-lg flex items-start gap-3">
                        <AlertCircle className="text-blue-600 shrink-0 mt-0.5" size={20} />
                        <div>
                            <h4 className="font-medium text-blue-900">Available Balance</h4>
                            <p className="text-blue-700 text-sm mt-1">You can withdraw up to <span className="font-bold">$5,240.00</span></p>
                        </div>
                    </div>

                    {/* Amount Input */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Amount to Withdraw</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">$</span>
                            <input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="0.00"
                                className="w-full pl-8 pr-4 py-3 text-lg font-semibold rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                            />
                        </div>
                    </div>

                    {/* Bank Selection */}
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-gray-700">Select Bank Account</label>
                        <div className="border rounded-xl p-4 flex items-center gap-4 cursor-pointer border-primary bg-primary/5 ring-1 ring-primary">
                            <div className="p-2 rounded-lg bg-primary text-white">
                                <Building size={24} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Chase Bank</h3>
                                <p className="text-sm text-gray-500">**** **** **** 4589</p>
                            </div>
                        </div>
                        <button className="text-primary text-sm font-medium hover:underline">
                            + Add new bank account
                        </button>
                    </div>
                </div>

                <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end">
                    <button className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                        Request Withdrawal
                    </button>
                </div>
            </div>
        </div>
    );
};

export default WithdrawFunds;
