import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Wallet, ArrowUpRight, ArrowDownLeft, History, User, Bell, LogOut, CreditCard } from 'lucide-react';
import { cn } from '../lib/utils';

const SidebarItem = ({ icon: Icon, label, to, active }) => (
    <Link
        to={to}
        className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
            active
                ? "bg-primary text-primary-foreground"
                : "text-gray-600 hover:bg-gray-100"
        )}
    >
        <Icon size={20} />
        <span className="font-medium">{label}</span>
    </Link>
);

const InvestorLayout = () => {
    const location = useLocation();

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', to: '/investor/dashboard' },
        { icon: ArrowDownLeft, label: 'Add Funds', to: '/investor/add-funds' },
        { icon: ArrowUpRight, label: 'Withdraw', to: '/investor/withdraw' },
        { icon: History, label: 'Transactions', to: '/investor/transactions' },
        { icon: CreditCard, label: 'Bank Accounts', to: '/investor/bank-accounts' },
        { icon: User, label: 'Profile & KYC', to: '/investor/profile' },
        { icon: Bell, label: 'Notifications', to: '/investor/notifications' },
    ];

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 flex flex-col fixed h-full z-10">
                <div className="p-6 border-b border-gray-100">
                    <h1 className="text-2xl font-bold text-primary">InvestPro</h1>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => (
                        <SidebarItem
                            key={item.to}
                            {...item}
                            active={location.pathname === item.to}
                        />
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-100">
                    <button className="flex items-center gap-3 px-4 py-3 w-full text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8">
                <header className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-800">
                        {navItems.find(item => item.to === location.pathname)?.label || 'Dashboard'}
                    </h2>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold">
                            JD
                        </div>
                    </div>
                </header>
                <Outlet />
            </main>
        </div>
    );
};

export default InvestorLayout;
