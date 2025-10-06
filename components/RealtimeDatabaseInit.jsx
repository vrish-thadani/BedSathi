import React, { useState } from 'react';
import { MOCK_HOSPITALS } from '../constants.js';
import { initializeDatabase, getAllHospitals } from '../lib/realtimeDatabase.js';
import Button from './shared/Button.jsx';
import Card from './shared/Card.jsx';

const RealtimeDatabaseInit = ({ onComplete }) => {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [hospitalsCount, setHospitalsCount] = useState(0);

  const checkExistingData = async () => {
    setLoading(true);
    try {
      const hospitals = await getAllHospitals();
      setHospitalsCount(hospitals.length);
      setStatus(`✅ Found ${hospitals.length} hospitals in database`);
    } catch (error) {
      setStatus(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleInitialize = async () => {
    setLoading(true);
    setStatus('🔄 Starting database initialization...');

    try {
      // Check if data already exists
      const existing = await getAllHospitals();
      if (existing.length > 0) {
        setStatus(`⚠️ Database already has ${existing.length} hospitals. Data exists!`);
        setHospitalsCount(existing.length);
        setLoading(false);
        return;
      }

      // Initialize with mock data
      await initializeDatabase(MOCK_HOSPITALS);
      
      setStatus(`🎉 Success! Added ${MOCK_HOSPITALS.length} hospitals to Realtime Database!`);
      setHospitalsCount(MOCK_HOSPITALS.length);
      
      // Notify parent component
      if (onComplete) {
        setTimeout(() => onComplete(), 2000);
      }
    } catch (error) {
      console.error('Error initializing database:', error);
      setStatus(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 p-8 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        <Card className="shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              🔥 Firebase Realtime Database
            </h1>
            <p className="text-gray-600">
              Initialize your Bed Saathi database with hospital data
            </p>
            <div className="mt-3 inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
              https://sem3pro-default-rtdb.firebaseio.com/
            </div>
          </div>

          {/* Status Display */}
          {status && (
            <div className={`mb-6 p-4 rounded-lg ${
              status.includes('Error') || status.includes('⚠️')
                ? 'bg-red-50 text-red-800 border border-red-200'
                : status.includes('Success') || status.includes('🎉')
                ? 'bg-green-50 text-green-800 border border-green-200'
                : 'bg-blue-50 text-blue-800 border border-blue-200'
            }`}>
              <p className="font-mono text-sm whitespace-pre-wrap">{status}</p>
            </div>
          )}

          {/* Current Count */}
          <div className="bg-gradient-to-r from-gray-50 to-white p-6 rounded-lg border border-gray-200 mb-6">
            <p className="text-sm text-gray-600 mb-2">Current hospitals in database:</p>
            <div className="flex items-baseline gap-2">
              <p className="text-5xl font-bold text-primary">{hospitalsCount}</p>
              <p className="text-gray-500">/ 30 total</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={checkExistingData}
              variant="secondary"
              disabled={loading}
              className="w-full"
            >
              {loading ? '⏳ Checking...' : '🔍 Check Database'}
            </Button>
            
            <Button
              onClick={handleInitialize}
              disabled={loading}
              className="w-full"
            >
              {loading ? '⏳ Adding Data...' : '➕ Initialize Database'}
            </Button>
          </div>

          {/* Instructions */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-2">📋 Instructions:</h3>
            <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
              <li>Click "Check Database" to see current data</li>
              <li>Click "Initialize Database" to add 30 hospitals</li>
              <li>Wait for success message</li>
              <li>Data will be live in Realtime Database!</li>
            </ol>
          </div>

          {/* What Gets Added */}
          <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
            <h3 className="font-semibold text-green-900 mb-2">✅ What gets added:</h3>
            <ul className="text-sm text-green-800 space-y-1">
              <li>• 30 Navi Mumbai hospitals</li>
              <li>• Real-time bed availability (General, Oxygen, ICU, Ventilator)</li>
              <li>• Hospital contact information</li>
              <li>• Location data</li>
              <li>• Subscription status</li>
              <li>• Reviews array (empty initially)</li>
            </ul>
          </div>

          {/* Database Structure */}
          <div className="mt-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
            <h3 className="font-semibold text-purple-900 mb-2">🗂️ Database Structure:</h3>
            <pre className="text-xs text-purple-800 font-mono bg-white p-3 rounded overflow-x-auto">
{`{
  "hospitals": {
    "h1": {
      "name": "Apollo Hospital",
      "location": "Nerul",
      "beds": { ... },
      "reviews": []
    }
  },
  "bedUpdates": { ... },
  "patientRequests": { ... }
}`}
            </pre>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default RealtimeDatabaseInit;
