import React from 'react';
import { cn } from '../../lib/utils';

const DashboardCard = ({ title, value, change, icon: Icon, trend }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-sm text-gray-500 font-medium">{title}</p>
                    <h3 className="text-2xl font-bold text-gray-900 mt-1">{value}</h3>
                </div>
                <div className={cn("p-3 rounded-lg", "bg-primary/5 text-primary")}>
                    <Icon size={24} />
                </div>
            </div>

            {change && (
                <div className="flex items-center gap-2 text-sm">
                    <span className={cn(
                        "font-medium px-2 py-0.5 rounded-full",
                        trend === 'up' ? "text-green-700 bg-green-50" : "text-red-700 bg-red-50"
                    )}>
                        {change}
                    </span>
                    <span className="text-gray-400">vs last month</span>
                </div>
            )}
        </div>
    );
};

export default DashboardCard;
