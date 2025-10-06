import React, { useState, useMemo, useEffect } from 'react';
import Card from './shared/Card.jsx';
import Button from './shared/Button.jsx';
import { HashMap } from '../lib/HashMap.js';
import { BalancedBst } from '../lib/BalancedBst.js';
import { SlidingWindow } from '../lib/SlidingWindow.js';
import { MOCK_PATIENT_REQUESTS } from '../constants.js';

const AnalyticsDemonstration = () => {
  const [patientIdToCheck, setPatientIdToCheck] = useState('p3');
  const patientHashMap = useMemo(() => {
    const map = new HashMap();
    MOCK_PATIENT_REQUESTS.forEach(p => map.set(p.id, p));
    return map;
  }, []);
  const isDuplicate = patientHashMap.has(patientIdToCheck);

  const [patientIdToSearch, setPatientIdToSearch] = useState('4');
  const [searchResult, setSearchResult] = useState(null);
  const patientBst = useMemo(() => {
    const bst = new BalancedBst();
    MOCK_PATIENT_REQUESTS.forEach(p => {
        const numericId = parseInt(p.id.replace('p', ''));
        bst.insert(numericId, p);
    });
    return bst;
  }, []);

  const handleBstSearch = () => {
    const numericId = parseInt(patientIdToSearch);
    if (!isNaN(numericId)) {
        setSearchResult(patientBst.search(numericId));
    } else {
        setSearchResult(null);
    }
  };

  const slidingWindow = useMemo(() => new SlidingWindow(60), []);
  const [admissionCount, setAdmissionCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        slidingWindow.addData(1);
        setAdmissionCount(slidingWindow.getCount());
      } else {
        setAdmissionCount(slidingWindow.getCount());
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [slidingWindow]);

  return (
    <Card>
      <h2 className="text-xl font-bold mb-4 text-primary">Data Structures Analytics</h2>
      <div className="space-y-6">
        
        <div>
          <h3 className="font-semibold text-secondary">Hash Map: Duplicate Check</h3>
          <p className="text-sm text-gray-600 mb-2">Checks if a patient ID already exists in the system to prevent duplicates. Using custom <span className="font-mono bg-gray-100 p-1 rounded">HashMap</span> class.</p>
          <div className="flex items-center gap-2">
            <input type="text" value={patientIdToCheck} onChange={e => setPatientIdToCheck(e.target.value)} className="w-full p-2 border rounded-md" placeholder="Enter patient ID (e.g., p3)" />
            <span className={`px-3 py-2 rounded-md font-semibold text-white ${isDuplicate ? 'bg-alert' : 'bg-success'}`}>
              {isDuplicate ? 'Duplicate' : 'Unique'}
            </span>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-secondary">Balanced BST: Patient Search</h3>
          <p className="text-sm text-gray-600 mb-2">Demonstrates efficient patient lookups by a numeric ID using a <span className="font-mono bg-gray-100 p-1 rounded">BalancedBst</span>.</p>
          <div className="flex items-center gap-2">
            <input type="number" value={patientIdToSearch} onChange={e => setPatientIdToSearch(e.target.value)} className="w-full p-2 border rounded-md" placeholder="Enter numeric ID (e.g., 4)" />
            <Button onClick={handleBstSearch}>Search</Button>
          </div>
          <div className="mt-2 p-2 bg-gray-50 rounded-md text-sm">
            <strong>Search Result:</strong> {searchResult ? `Found ${searchResult.name}` : 'Patient not found.'}
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-secondary">Sliding Window: Recent Activity</h3>
          <p className="text-sm text-gray-600 mb-2">Tracks the number of new admissions within the last minute using a <span className="font-mono bg-gray-100 p-1 rounded">SlidingWindow</span> algorithm.</p>
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-center">
            <p className="text-3xl font-bold text-primary">{admissionCount}</p>
            <p className="text-gray-600">Admissions in the last 60 seconds</p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default AnalyticsDemonstration;


