import React, { useState } from 'react';
import { CreditCard, Building, Upload, CheckCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

const PaymentMethod = ({ icon: Icon, title, description, selected, onClick }) => (
    <div
        onClick={onClick}
        className={cn(
            "cursor-pointer border rounded-xl p-4 flex items-start gap-4 transition-all",
            selected
                ? "border-primary bg-primary/5 ring-1 ring-primary"
                : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
        )}
    >
        <div className={cn("p-2 rounded-lg", selected ? "bg-primary text-white" : "bg-gray-100 text-gray-500")}>
            <Icon size={24} />
        </div>
        <div>
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-500">{description}</p>
        </div>
        {selected && <CheckCircle className="ml-auto text-primary" size={20} />}
    </div>
);

const AddFunds = () => {
    const [method, setMethod] = useState('bank');
    const [amount, setAmount] = useState('');

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Add Funds</h1>
                <p className="text-gray-500">Deposit money into your investment wallet</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 space-y-6">
                    {/* Amount Input */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Amount to Deposit</label>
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

                    {/* Payment Methods */}
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-gray-700">Payment Method</label>
                        <div className="grid grid-cols-1 gap-3">
                            <PaymentMethod
                                icon={Building}
                                title="Bank Transfer"
                                description="Direct transfer from your bank account"
                                selected={method === 'bank'}
                                onClick={() => setMethod('bank')}
                            />
                            <PaymentMethod
                                icon={CreditCard}
                                title="Credit / Debit Card"
                                description="Instant deposit via card"
                                selected={method === 'card'}
                                onClick={() => setMethod('card')}
                            />
                        </div>
                    </div>

                    {/* Proof of Payment (only for bank transfer) */}
                    {method === 'bank' && (
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Upload Proof of Payment</label>
                            <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 text-gray-500">
                                    <Upload size={24} />
                                </div>
                                <p className="text-sm font-medium text-gray-900">Click to upload or drag and drop</p>
                                <p className="text-xs text-gray-500 mt-1">PDF, JPG or PNG (max. 5MB)</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end">
                    <button className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                        Proceed to Payment
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddFunds;
