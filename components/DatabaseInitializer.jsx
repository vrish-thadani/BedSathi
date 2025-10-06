import React, { useState } from 'react';
import { db } from '../lib/firebase.js';
import { collection, doc, setDoc, getDocs } from 'firebase/firestore';
import { MOCK_HOSPITALS } from '../constants.js';
import Button from './shared/Button.jsx';
import Card from './shared/Card.jsx';

const DatabaseInitializer = () => {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [hospitalsCount, setHospitalsCount] = useState(0);

  const checkExistingData = async () => {
    try {
      const hospitalsRef = collection(db, 'hospitals');
      const snapshot = await getDocs(hospitalsRef);
      setHospitalsCount(snapshot.size);
      return snapshot.size;
    } catch (error) {
      console.error('Error checking data:', error);
      return 0;
    }
  };

  const initializeDatabase = async () => {
    setLoading(true);
    setStatus('🔄 Starting database initialization...');

    try {
      // Check if data already exists
      const existingCount = await checkExistingData();
      if (existingCount > 0) {
        setStatus(`⚠️ Database already has ${existingCount} hospitals. Clear first or skip.`);
        setLoading(false);
        return;
      }

      // Add all hospitals
      let addedCount = 0;
      for (const hospital of MOCK_HOSPITALS) {
        const hospitalRef = doc(db, 'hospitals', hospital.id);
        
        const hospitalData = {
          name: hospital.name,
          location: hospital.location,
          beds: hospital.beds,
          reviews: hospital.reviews || [],
          contact: '+91-9876543210',
          email: `admin@${hospital.name.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '')}.com`,
          adminEmails: ['vrishthadani14@gmail.com'],
          subscription: 'free',
          subscriptionStatus: 'active',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        };
        
        await setDoc(hospitalRef, hospitalData);
        addedCount++;
        setStatus(`✅ Added ${addedCount}/${MOCK_HOSPITALS.length}: ${hospital.name}`);
      }

      setStatus(`🎉 Success! Added ${addedCount} hospitals to Firestore!`);
      setHospitalsCount(addedCount);
    } catch (error) {
      console.error('Error initializing database:', error);
      setStatus(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const clearDatabase = async () => {
    if (!window.confirm('Are you sure you want to delete all hospitals?')) {
      return;
    }

    setLoading(true);
    setStatus('🗑️ Clearing database...');

    try {
      const hospitalsRef = collection(db, 'hospitals');
      const snapshot = await getDocs(hospitalsRef);
      
      let deletedCount = 0;
      for (const docSnapshot of snapshot.docs) {
        await docSnapshot.ref.delete();
        deletedCount++;
        setStatus(`🗑️ Deleted ${deletedCount}/${snapshot.size} hospitals`);
      }

      setStatus(`✅ Cleared ${deletedCount} hospitals from database`);
      setHospitalsCount(0);
    } catch (error) {
      console.error('Error clearing database:', error);
      setStatus(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-lg">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              🔥 Firestore Database Initializer
            </h1>
            <p className="text-gray-600">
              Initialize your Bed Saathi database with hospital data
            </p>
          </div>

          <div className="space-y-4">
            {/* Status Display */}
            {status && (
              <div className={`p-4 rounded-lg ${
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
            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="text-sm text-gray-600">Current hospitals in database:</p>
              <p className="text-3xl font-bold text-primary">{hospitalsCount}</p>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <Button
                onClick={checkExistingData}
                variant="secondary"
                disabled={loading}
                className="w-full"
              >
                🔍 Check Database
              </Button>
              
              <Button
                onClick={initializeDatabase}
                disabled={loading}
                className="w-full"
              >
                {loading ? '⏳ Adding...' : '➕ Add Hospitals'}
              </Button>
            </div>

            <Button
              onClick={clearDatabase}
              variant="danger"
              disabled={loading}
              className="w-full"
            >
              🗑️ Clear All Data
            </Button>

            {/* Instructions */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-2">📋 Instructions:</h3>
              <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                <li>Make sure Firestore is enabled in Firebase Console</li>
                <li>Click "Check Database" to see current data</li>
                <li>Click "Add Hospitals" to initialize with 30 hospitals</li>
                <li>Wait for success message</li>
                <li>Refresh your app to see live data!</li>
              </ol>
            </div>

            {/* What Gets Added */}
            <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
              <h3 className="font-semibold text-green-900 mb-2">✅ What gets added:</h3>
              <ul className="text-sm text-green-800 space-y-1">
                <li>• 30 Navi Mumbai hospitals</li>
                <li>• Real-time bed availability data</li>
                <li>• Hospital contact information</li>
                <li>• Admin email mappings</li>
                <li>• Subscription status</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DatabaseInitializer;
