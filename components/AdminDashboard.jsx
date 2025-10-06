import React, { useState, useEffect } from 'react';
import Button from './shared/Button.jsx';
import Card from './shared/Card.jsx';
import { LogoutIcon } from './shared/Icon.jsx';
import PatientQueue from './PatientQueue.jsx';
import AnalyticsDemonstration from './AnalyticsDemonstration.jsx';
import PricingPage from './PricingPage.jsx';
import { subscribeToPatientRequests } from '../lib/realtimeDatabase.js';

const BedManagementControl = ({ label, count, onUpdate }) => {
    return (
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200 hover:border-primary transition-all hover:shadow-md">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                </div>
                <span className="font-semibold text-gray-900">{label}</span>
            </div>
            <div className="flex items-center gap-3">
                <button 
                    onClick={() => onUpdate(count - 1)} 
                    className="w-9 h-9 rounded-lg bg-red-100 hover:bg-red-200 text-red-600 font-bold transition-all hover:scale-110 active:scale-95 shadow-sm"
                >
                    -
                </button>
                <span className="w-12 text-center font-bold text-xl text-gray-900">{count}</span>
                <button 
                    onClick={() => onUpdate(count + 1)} 
                    className="w-9 h-9 rounded-lg bg-green-100 hover:bg-green-200 text-green-600 font-bold transition-all hover:scale-110 active:scale-95 shadow-sm"
                >
                    +
                </button>
            </div>
        </div>
    );
};

const AdminDashboard = ({ hospitals, adminUser, onLogout, onUpdateBedCount }) => {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' or 'pricing'
  const [currentPlan, setCurrentPlan] = useState('free'); // Track current subscription
  const [patientStats, setPatientStats] = useState({ pending: 0, admitted: 0, total: 0 });
  
  const adminHospital = hospitals.find(h => h.id === adminUser.hospitalId);

  if (!adminHospital) {
    return <div>Error: Hospital not found for this admin.</div>;
  }

  // Subscribe to patient requests for statistics
  useEffect(() => {
    const unsubscribe = subscribeToPatientRequests((requests) => {
      const pending = requests.filter(r => r.status === 'pending').length;
      const admitted = requests.filter(r => r.status === 'admitted').length;
      setPatientStats({
        pending,
        admitted,
        total: requests.length
      });
    });
    
    return () => unsubscribe();
  }, []);

  const handleSelectPlan = (planId, billingCycle) => {
    console.log('Selected plan:', planId, billingCycle);
    setCurrentPlan(planId);
  };

  // Show pricing page if pricing tab is active
  if (activeTab === 'pricing') {
    return (
      <div>
        <header className="flex justify-between items-center p-6 bg-white shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-secondary">Subscription Plans</h1>
            <p className="text-gray-600">Upgrade your hospital's capabilities</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => setActiveTab('dashboard')} variant="secondary">
              ← Back to Dashboard
            </Button>
            <Button onClick={onLogout} variant="danger" className="flex items-center gap-2">
              <LogoutIcon className="w-5 h-5"/>
              <span>Logout</span>
            </Button>
          </div>
        </header>
        <PricingPage 
          currentPlan={currentPlan} 
          onSelectPlan={handleSelectPlan}
          hospitalId={adminUser.hospitalId}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Header Bar */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-secondary">Admin Dashboard</h1>
              <p className="text-gray-600 mt-1">Managing: <span className="font-semibold text-gray-900">{adminHospital.name}</span></p>
            </div>
            <Button onClick={onLogout} variant="danger" className="flex items-center gap-2">
                <LogoutIcon className="w-5 h-5"/>
                <span>Logout</span>
            </Button>
          </div>
          
          {/* Plan Badge */}
          <div className="mt-4 flex items-center gap-3 pb-2">
            <span className="text-sm text-gray-600">Current Plan:</span>
            <span className="px-4 py-1.5 bg-gradient-to-r from-blue-100 to-blue-50 text-blue-800 rounded-full text-sm font-semibold capitalize border border-blue-200">
              {currentPlan}
            </span>
            <button
              onClick={() => setActiveTab('pricing')}
              className="text-sm text-white bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-blue-700 px-4 py-1.5 rounded-full font-medium transition-all shadow-sm hover:shadow-md"
            >
              ✨ Upgrade Plan
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 mb-1">Pending Requests</p>
              <p className="text-4xl font-bold text-orange-600">{patientStats.pending}</p>
            </div>
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-teal-50 border-2 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 mb-1">Admitted Today</p>
              <p className="text-4xl font-bold text-green-600">{patientStats.admitted}</p>
            </div>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 mb-1">Total Requests</p>
              <p className="text-4xl font-bold text-blue-600">{patientStats.total}</p>
            </div>
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
        </Card>
      </div>

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
            {/* Bed Management Card */}
            <Card className="shadow-lg border-0">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Real-Time Bed Management</h2>
                        <p className="text-sm text-gray-500 mt-1">Update bed availability in real-time</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                    </div>
                </div>
                <div className="space-y-4">
                    <BedManagementControl label="General Beds" count={adminHospital.beds.general} onUpdate={(c) => onUpdateBedCount(adminHospital.id, 'general', c)} />
                    <BedManagementControl label="Oxygen Beds" count={adminHospital.beds.oxygen} onUpdate={(c) => onUpdateBedCount(adminHospital.id, 'oxygen', c)} />
                    <BedManagementControl label="ICU Beds" count={adminHospital.beds.icu} onUpdate={(c) => onUpdateBedCount(adminHospital.id, 'icu', c)} />
                    <BedManagementControl label="Ventilator Beds" count={adminHospital.beds.ventilator} onUpdate={(c) => onUpdateBedCount(adminHospital.id, 'ventilator', c)} />
                </div>
                <div className="mt-6 pt-4 border-t border-gray-200">
                    <p className="text-xs text-gray-500 flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Last updated: Just now
                    </p>
                </div>
            </Card>

            {/* Upgrade Prompt Card */}
            {currentPlan === 'free' && (
              <Card className="bg-gradient-to-r from-blue-50 to-teal-50 border-2 border-blue-200">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      🚀 Unlock Premium Features
                    </h3>
                    <p className="text-gray-700 mb-4">
                      Upgrade to Professional or Enterprise plan to access:
                    </p>
                    <ul className="space-y-2 mb-4">
                      <li className="flex items-center text-sm text-gray-700">
                        <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Unlimited bed updates
                      </li>
                      <li className="flex items-center text-sm text-gray-700">
                        <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Advanced analytics & insights
                      </li>
                      <li className="flex items-center text-sm text-gray-700">
                        <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Priority hospital listing
                      </li>
                      <li className="flex items-center text-sm text-gray-700">
                        <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        24/7 priority support
                      </li>
                    </ul>
                    <Button onClick={() => setActiveTab('pricing')} className="w-full sm:w-auto">
                      View Pricing Plans →
                    </Button>
                  </div>
                </div>
              </Card>
            )}
        </div>

        <div className="lg:col-span-1">
            <PatientQueue />
        </div>
      </main>
      </div>
    </div>
  );
};

export default AdminDashboard;


