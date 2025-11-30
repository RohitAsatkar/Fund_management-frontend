import React from 'react';
import { Users, DollarSign, FileCheck, AlertCircle } from 'lucide-react';
import DashboardCard from '../../components/dashboard/DashboardCard';

const AdminDashboard = () => {
    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <DashboardCard
                    title="Total AUM"
                    value="$5.2M"
                    change="+12.5%"
                    trend="up"
                    icon={DollarSign}
                />
                <DashboardCard
                    title="Active Investors"
                    value="1,234"
                    change="+5.2%"
                    trend="up"
                    icon={Users}
                />
                <DashboardCard
                    title="Pending Approvals"
                    value="23"
                    change="-2"
                    trend="down"
                    icon={FileCheck}
                />
                <DashboardCard
                    title="Alerts"
                    value="5"
                    icon={AlertCircle}
                />
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-gray-900">Recent Fund Requests</h3>
                    <a href="/admin/approvals" className="text-primary text-sm font-medium hover:underline">View All</a>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="pb-4 font-medium text-gray-500">Investor</th>
                                <th className="pb-4 font-medium text-gray-500">Type</th>
                                <th className="pb-4 font-medium text-gray-500">Amount</th>
                                <th className="pb-4 font-medium text-gray-500">Date</th>
                                <th className="pb-4 font-medium text-gray-500">Status</th>
                                <th className="pb-4 font-medium text-gray-500">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <tr key={i} className="group hover:bg-gray-50 transition-colors">
                                    <td className="py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold">JD</div>
                                            <span className="font-medium text-gray-900">John Doe</span>
                                        </div>
                                    </td>
                                    <td className="py-4 text-gray-600">Deposit</td>
                                    <td className="py-4 font-medium text-gray-900">$10,000</td>
                                    <td className="py-4 text-gray-500">Oct 24, 2025</td>
                                    <td className="py-4">
                                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">Pending</span>
                                    </td>
                                    <td className="py-4">
                                        <button className="text-primary hover:underline text-sm font-medium">Review</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
