import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import AdminLayout from './layouts/AdminLayout';
import InvestorLayout from './layouts/InvestorLayout';
import AuthLayout from './layouts/AuthLayout';

// Pages
import AdminLogin from './pages/auth/AdminLogin';
import InvestorLogin from './pages/auth/InvestorLogin';
import InvestorDashboard from './pages/investor/Dashboard';
import AdminDashboard from './pages/admin/Dashboard';
import AddFunds from './pages/investor/AddFunds';
import FundApprovals from './pages/admin/FundApprovals';

import ForgotPassword from './pages/auth/ForgotPassword';
import InvestorSignUp from './pages/auth/InvestorSignUp';
import OTPVerification from './pages/auth/OTPVerification';
import UserManagement from './pages/admin/UserManagement';
import AdminSettings from './pages/admin/Settings';
import InterestManagement from './pages/admin/InterestManagement';
import BulkLoading from './pages/admin/BulkLoading';
import TransactionLogs from './pages/admin/TransactionLogs';
import WithdrawFunds from './pages/investor/WithdrawFunds';
import Transactions from './pages/investor/Transactions';
import BankAccounts from './pages/investor/BankAccounts';
import ProfileKYC from './pages/investor/ProfileKYC';
import Notifications from './pages/investor/Notifications';

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/login" element={<InvestorLogin />} />
          <Route path="/signup" element={<InvestorSignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/otp" element={<OTPVerification />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="approvals" element={<FundApprovals />} />
          <Route path="interest" element={<InterestManagement />} />
          <Route path="bulk-loading" element={<BulkLoading />} />
          <Route path="logs" element={<TransactionLogs />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* Investor Routes */}
        <Route path="/investor" element={<InvestorLayout />}>
          <Route index element={<Navigate to="/investor/dashboard" replace />} />
          <Route path="dashboard" element={<InvestorDashboard />} />
          <Route path="add-funds" element={<AddFunds />} />
          <Route path="withdraw" element={<WithdrawFunds />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="bank-accounts" element={<BankAccounts />} />
          <Route path="profile" element={<ProfileKYC />} />
          <Route path="notifications" element={<Notifications />} />
        </Route>

        {/* Default Redirect */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
