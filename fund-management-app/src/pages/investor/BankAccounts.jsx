import React from 'react';
import { CreditCard, Plus, Trash2, Building } from 'lucide-react';

const BankAccounts = () => {
    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Bank Accounts</h1>
                    <p className="text-gray-500">Manage your linked bank accounts and cards</p>
                </div>
                <button className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center gap-2">
                    <Plus size={20} />
                    Add New Account
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="font-bold text-gray-900">Linked Accounts</h3>
                </div>
                <div className="divide-y divide-gray-100">
                    <div className="p-6 flex items-center justify-between group hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                                <Building size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900">Chase Bank</h4>
                                <p className="text-sm text-gray-500">Checking Account •••• 4589</p>
                                <span className="inline-flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full mt-1">
                                    Primary
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                                Edit
                            </button>
                            <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>

                    <div className="p-6 flex items-center justify-between group hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
                                <Building size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900">Bank of America</h4>
                                <p className="text-sm text-gray-500">Savings Account •••• 9012</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                                Set as Primary
                            </button>
                            <button className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                                Edit
                            </button>
                            <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="font-bold text-gray-900">Linked Cards</h3>
                </div>
                <div className="divide-y divide-gray-100">
                    <div className="p-6 flex items-center justify-between group hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gray-900 text-white rounded-xl flex items-center justify-center">
                                <CreditCard size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900">Visa Debit</h4>
                                <p className="text-sm text-gray-500">Expires 12/28 •••• 4242</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BankAccounts;
