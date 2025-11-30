import React, { useState } from 'react';
import { User, FileText, CreditCard, Upload, CheckCircle, Plus, Trash2 } from 'lucide-react';
import { cn } from '../../lib/utils';

const ProfileKYC = () => {
    const [activeTab, setActiveTab] = useState('personal');

    const tabs = [
        { id: 'personal', label: 'Personal Information', icon: User },
        { id: 'kyc', label: 'KYC Documents', icon: FileText },
        { id: 'bank', label: 'Bank Accounts', icon: CreditCard },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Profile & KYC</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Navigation/Status */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                        <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-gray-500">
                            JD
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">John Doe</h2>
                        <p className="text-gray-500">john.doe@example.com</p>
                        <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                            <CheckCircle size={16} />
                            Verified Investor
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={cn(
                                    "w-full text-left px-6 py-4 font-medium flex items-center gap-3 transition-colors border-l-4",
                                    activeTab === tab.id
                                        ? "border-primary bg-primary/5 text-primary"
                                        : "border-transparent text-gray-600 hover:bg-gray-50"
                                )}
                            >
                                <tab.icon size={20} />
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Column - Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Personal Info Section */}
                    {activeTab === 'personal' && (
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-6">Personal Information</h3>
                            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">First Name</label>
                                    <input type="text" defaultValue="John" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Last Name</label>
                                    <input type="text" defaultValue="Doe" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Phone Number</label>
                                    <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Date of Birth</label>
                                    <input type="date" defaultValue="1990-01-01" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" />
                                </div>
                                <div className="md:col-span-2 space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Address</label>
                                    <input type="text" defaultValue="123 Investment St, New York, NY 10001" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" />
                                </div>
                                <div className="md:col-span-2 flex justify-end">
                                    <button className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                                        Save Changes
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* KYC Documents Section */}
                    {activeTab === 'kyc' && (
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-6">KYC Documents</h3>
                            <div className="space-y-4">
                                <div className="border rounded-xl p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                                            <FileText size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900">National ID Card</h4>
                                            <p className="text-sm text-green-600">Verified on Oct 20, 2025</p>
                                        </div>
                                    </div>
                                    <button className="text-sm text-gray-500 hover:text-primary">View</button>
                                </div>

                                <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                                    <Upload className="mx-auto text-gray-400 mb-2" size={24} />
                                    <p className="text-sm font-medium text-gray-900">Upload Proof of Address</p>
                                    <p className="text-xs text-gray-500">Utility bill or bank statement</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Bank Accounts Section */}
                    {activeTab === 'bank' && (
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-bold text-gray-900">Bank Accounts</h3>
                                <button className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
                                    <Plus size={16} />
                                    Add New Account
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div className="border rounded-xl p-4 flex items-center justify-between group">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                                            <CreditCard size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900">Chase Bank</h4>
                                            <p className="text-sm text-gray-500">**** **** **** 4589</p>
                                        </div>
                                    </div>
                                    <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                                        <Trash2 size={18} />
                                    </button>
                                </div>

                                <div className="border rounded-xl p-4 flex items-center justify-between group">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                                            <CreditCard size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900">Bank of America</h4>
                                            <p className="text-sm text-gray-500">**** **** **** 9012</p>
                                        </div>
                                    </div>
                                    <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProfileKYC;
