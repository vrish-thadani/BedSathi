import React, { useState } from 'react';
import { MOCK_HOSPITALS, MOCK_PATIENT_REQUESTS } from '../constants.js';
import { initializeDatabase, getAllHospitals, addPatientRequest } from '../lib/realtimeDatabase.js';
import Button from './shared/Button.jsx';
import Card from './shared/Card.jsx';

const DatabaseSetup = ({ onComplete }) => {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [hospitalsCount, setHospitalsCount] = useState(0);
  const [step, setStep] = useState(1);

  const checkDatabase = async () => {
    setLoading(true);
    setStatus('🔍 Checking database...');
    
    try {
      const hospitals = await getAllHospitals();
      setHospitalsCount(hospitals.length);
      
      if (hospitals.length > 0) {
        setStatus(`✅ Database has ${hospitals.length} hospitals`);
      } else {
        setStatus('⚠️ Database is empty. Click "Add Hospitals" to initialize.');
      }
    } catch (error) {
      setStatus(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const addHospitals = async () => {
    setLoading(true);
    setStatus('🔄 Adding hospitals to database...');
    
    try {
      await initializeDatabase(MOCK_HOSPITALS);
      setStatus(`✅ Successfully added ${MOCK_HOSPITALS.length} hospitals!`);
      setHospitalsCount(MOCK_HOSPITALS.length);
      setStep(2);
    } catch (error) {
      setStatus(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const addPatients = async () => {
    setLoading(true);
    setStatus('🔄 Adding patient requests...');
    
    try {
      let count = 0;
      for (const patient of MOCK_PATIENT_REQUESTS) {
        await addPatientRequest({
          ...patient,
          timestamp: patient.timestamp || Date.now()
        });
        count++;
        setStatus(`✅ Added ${count}/${MOCK_PATIENT_REQUESTS.length} patients`);
      }
      
      setStatus(`🎉 Successfully added ${count} patient requests!`);
      setStep(3);
    } catch (error) {
      setStatus(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const finishSetup = () => {
    if (onComplete) {
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 p-4 sm:p-8 flex items-center justify-center">
      <div className="max-w-3xl w-full">
        <Card className="shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              🔥 Database Setup
            </h1>
            <p className="text-gray-600 text-lg">
              Initialize Firebase Realtime Database
            </p>
            <div className="mt-4 inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-lg text-sm font-mono">
              https://sem3pro-default-rtdb.firebaseio.com/
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex justify-between mb-8">
            <StepIndicator number={1} label="Hospitals" active={step >= 1} completed={step > 1} />
            <div className="flex-1 h-1 bg-gray-200 self-center mx-2">
              <div className={`h-full bg-primary transition-all ${step > 1 ? 'w-full' : 'w-0'}`}></div>
            </div>
            <StepIndicator number={2} label="Patients" active={step >= 2} completed={step > 2} />
            <div className="flex-1 h-1 bg-gray-200 self-center mx-2">
              <div className={`h-full bg-primary transition-all ${step > 2 ? 'w-full' : 'w-0'}`}></div>
            </div>
            <StepIndicator number={3} label="Complete" active={step >= 3} completed={step > 3} />
          </div>

          {/* Status Display */}
          {status && (
            <div className={`mb-6 p-4 rounded-lg border-2 ${
              status.includes('Error') || status.includes('⚠️')
                ? 'bg-red-50 text-red-800 border-red-200'
                : status.includes('Success') || status.includes('🎉')
                ? 'bg-green-50 text-green-800 border-green-200'
                : 'bg-blue-50 text-blue-800 border-blue-200'
            }`}>
              <p className="font-semibold">{status}</p>
            </div>
          )}

          {/* Current Count */}
          <div className="bg-gradient-to-r from-gray-50 to-white p-6 rounded-xl border border-gray-200 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600 mb-1">Hospitals in Database</p>
                <p className="text-4xl font-bold text-primary">{hospitalsCount}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600 mb-1">Total Available</p>
                <p className="text-4xl font-bold text-gray-400">30</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            {step === 1 && (
              <>
                <Button
                  onClick={checkDatabase}
                  variant="secondary"
                  disabled={loading}
                  className="w-full"
                >
                  {loading ? '⏳ Checking...' : '🔍 Check Database'}
                </Button>
                
                <Button
                  onClick={addHospitals}
                  disabled={loading}
                  className="w-full"
                >
                  {loading ? '⏳ Adding Hospitals...' : '➕ Add 30 Hospitals'}
                </Button>
              </>
            )}

            {step === 2 && (
              <Button
                onClick={addPatients}
                disabled={loading}
                className="w-full"
              >
                {loading ? '⏳ Adding Patients...' : '➕ Add Sample Patient Requests'}
              </Button>
            )}

            {step === 3 && (
              <Button
                onClick={finishSetup}
                className="w-full"
              >
                ✅ Complete Setup & Start App
              </Button>
            )}
          </div>

          {/* Instructions */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-2">📋 Setup Steps:</h3>
            <ol className="text-sm text-blue-800 space-y-2 list-decimal list-inside">
              <li>Click "Check Database" to verify connection</li>
              <li>Click "Add 30 Hospitals" to initialize hospital data</li>
              <li>Click "Add Sample Patient Requests" for demo data</li>
              <li>Click "Complete Setup" to start using the app</li>
            </ol>
          </div>

          {/* What Gets Added */}
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h3 className="font-semibold text-green-900 mb-2">🏥 Hospitals</h3>
              <ul className="text-sm text-green-800 space-y-1">
                <li>• 30 Navi Mumbai hospitals</li>
                <li>• Bed availability data</li>
                <li>• Contact information</li>
                <li>• Location details</li>
              </ul>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <h3 className="font-semibold text-purple-900 mb-2">👥 Patients</h3>
              <ul className="text-sm text-purple-800 space-y-1">
                <li>• 5 sample patient requests</li>
                <li>• Different severity levels</li>
                <li>• Complete patient info</li>
                <li>• Medical history</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

// Step Indicator Component
const StepIndicator = ({ number, label, active, completed }) => (
  <div className="flex flex-col items-center">
    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
      completed 
        ? 'bg-green-500 text-white' 
        : active 
        ? 'bg-primary text-white' 
        : 'bg-gray-200 text-gray-500'
    }`}>
      {completed ? '✓' : number}
    </div>
    <p className={`text-xs mt-2 font-medium ${active ? 'text-primary' : 'text-gray-500'}`}>
      {label}
    </p>
  </div>
);

export default DatabaseSetup;
