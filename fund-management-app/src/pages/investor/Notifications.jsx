import React from 'react';
import { Bell, Check, Info, AlertTriangle } from 'lucide-react';

const Notifications = () => {
    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
                <button className="text-primary text-sm font-medium hover:underline">
                    Mark all as read
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y divide-gray-100">
                {[
                    { type: 'success', title: 'Deposit Successful', message: 'Your deposit of $1,250.00 has been confirmed.', time: '2 hours ago' },
                    { type: 'info', title: 'New Feature Available', message: 'You can now download your monthly statements directly.', time: '1 day ago' },
                    { type: 'warning', title: 'KYC Update Required', message: 'Please update your proof of address document.', time: '2 days ago' },
                    { type: 'success', title: 'Interest Payout', message: 'You received an interest payout of $45.20.', time: '3 days ago' },
                ].map((notif, i) => (
                    <div key={i} className={`p-6 flex gap-4 hover:bg-gray-50 transition-colors ${i === 0 ? 'bg-blue-50/50' : ''}`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 
                            ${notif.type === 'success' ? 'bg-green-100 text-green-600' :
                                notif.type === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                                    'bg-blue-100 text-blue-600'}`}>
                            {notif.type === 'success' ? <Check size={20} /> :
                                notif.type === 'warning' ? <AlertTriangle size={20} /> :
                                    <Info size={20} />}
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <h4 className="font-semibold text-gray-900">{notif.title}</h4>
                                <span className="text-xs text-gray-500">{notif.time}</span>
                            </div>
                            <p className="text-gray-600 mt-1 text-sm">{notif.message}</p>
                        </div>
                        {i === 0 && (
                            <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Notifications;
