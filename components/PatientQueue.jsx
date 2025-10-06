import React, { useState, useEffect } from 'react';
import { PatientSeverity } from '../types.js';
import { MOCK_PATIENT_REQUESTS } from '../constants.js';
import { PriorityQueue } from '../lib/PriorityQueue.js';
import Card from './shared/Card.jsx';
import Button from './shared/Button.jsx';
import { subscribeToPatientRequests, updatePatientRequestStatus, deletePatientRequest } from '../lib/realtimeDatabase.js';

const getSeverityBadge = (severity) => {
  switch (severity) {
    case PatientSeverity.CRITICAL:
      return <span className="px-2 py-1 text-xs font-semibold text-white bg-red-600 rounded-full">Critical</span>;
    case PatientSeverity.HIGH:
      return <span className="px-2 py-1 text-xs font-semibold text-white bg-orange-500 rounded-full">High</span>;
    case PatientSeverity.MEDIUM:
      return <span className="px-2 py-1 text-xs font-semibold text-black bg-yellow-400 rounded-full">Medium</span>;
    case PatientSeverity.LOW:
      return <span className="px-2 py-1 text-xs font-semibold text-white bg-green-500 rounded-full">Low</span>;
    default:
      return null;
  }
};

const PatientQueue = () => {
  const [patientQueue, setPatientQueue] = useState(new PriorityQueue());
  const [displayList, setDisplayList] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [useRealtime, setUseRealtime] = useState(true);

  useEffect(() => {
    if (useRealtime) {
      // Subscribe to real-time patient requests
      const unsubscribe = subscribeToPatientRequests((requests) => {
        const pq = new PriorityQueue();
        
        // Filter only pending requests
        const pendingRequests = requests.filter(r => r.status === 'pending');
        
        // Add to priority queue
        pendingRequests.forEach(p => pq.enqueue(p, p.severity));
        
        setPatientQueue(pq);
        setDisplayList(pq.toArray());
      });
      
      return () => unsubscribe();
    } else {
      // Use mock data
      const pq = new PriorityQueue();
      MOCK_PATIENT_REQUESTS.forEach(p => pq.enqueue(p, p.severity));
      setPatientQueue(pq);
      setDisplayList(pq.toArray());
    }
  }, [useRealtime]);

  const handleProcessNext = async () => {
    const currentItems = patientQueue.toArray();
    if (currentItems.length > 0 && useRealtime) {
      const firstPatient = currentItems[0];
      try {
        // Mark as completed and delete from database
        await deletePatientRequest(firstPatient.id);
        setSelectedPatient(null);
      } catch (error) {
        console.error('Error processing patient:', error);
        alert('Error processing patient request');
      }
    } else {
      // Mock data handling
      const newQueue = new PriorityQueue();
      currentItems.slice(1).forEach(p => newQueue.enqueue(p, p.severity));
      
      setPatientQueue(newQueue);
      setDisplayList(newQueue.toArray());
      setSelectedPatient(null);
    }
  };

  const handlePatientClick = (patient) => {
    setSelectedPatient(patient);
  };

  const handleAdmitPatient = async () => {
    if (selectedPatient && useRealtime) {
      try {
        await updatePatientRequestStatus(selectedPatient.id, 'admitted');
        await deletePatientRequest(selectedPatient.id);
        alert(`✅ ${selectedPatient.name} admitted successfully!`);
        setSelectedPatient(null);
      } catch (error) {
        console.error('Error admitting patient:', error);
        alert('Error admitting patient');
      }
    } else {
      alert(`Admitting ${selectedPatient.name} to ${selectedPatient.bedType} bed`);
      handleProcessNext();
    }
  };

  return (
    <Card className="max-h-[80vh] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-primary">Patient Admission Queue</h2>
        <button
          onClick={() => setUseRealtime(!useRealtime)}
          className={`text-xs px-3 py-1 rounded-full font-semibold ${
            useRealtime 
              ? 'bg-green-100 text-green-800' 
              : 'bg-gray-100 text-gray-800'
          }`}
        >
          {useRealtime ? '🔴 Live' : '📝 Mock'}
        </button>
      </div>
      <p className="text-sm text-gray-500 mb-4">
        Using a <span className="font-mono bg-gray-100 p-1 rounded">Max-Heap Priority Queue</span> to ensure the most critical patients are handled first.
      </p>

      <div className="flex-grow overflow-y-auto space-y-3 pr-2">
        {displayList.length > 0 ? (
          displayList.map((patient, index) => (
            <div 
              key={patient.id} 
              onClick={() => handlePatientClick(patient)}
              className={`p-3 rounded-lg border flex justify-between items-center cursor-pointer hover:shadow-md transition-all ${
                index === 0 ? 'bg-blue-50 border-primary shadow-sm' : 'bg-white hover:bg-gray-50'
              }`}
            >
              <div>
                <p className="font-semibold">{patient.name}</p>
                <p className="text-xs text-gray-500">
                  Requested: {new Date(patient.timestamp).toLocaleTimeString()}
                </p>
              </div>
              {getSeverityBadge(patient.severity)}
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 py-8">No pending admission requests.</p>
        )}
      </div>

      <div className="mt-6">
        <Button onClick={handleProcessNext} disabled={patientQueue.isEmpty()} className="w-full">
          Process Next Patient
        </Button>
      </div>

      {/* Patient Details Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedPatient(null)}>
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-primary to-blue-600 text-white p-6 rounded-t-xl">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold">{selectedPatient.name}</h3>
                  <p className="text-blue-100 mt-1">Patient ID: {selectedPatient.id}</p>
                </div>
                <button 
                  onClick={() => setSelectedPatient(null)}
                  className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-all"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="mt-3">
                {getSeverityBadge(selectedPatient.severity)}
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {/* Personal Information */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Personal Information
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <InfoItem label="Age" value={`${selectedPatient.age} years`} />
                  <InfoItem label="Gender" value={selectedPatient.gender} />
                  <InfoItem label="Contact" value={selectedPatient.contact} />
                  <InfoItem label="Email" value={selectedPatient.email} />
                </div>
                <div className="mt-3">
                  <InfoItem label="Address" value={selectedPatient.address} fullWidth />
                </div>
              </div>

              {/* Medical Information */}
              <div className="border-t pt-6">
                <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Medical Information
                </h4>
                <div className="space-y-3">
                  <InfoItem label="Required Bed Type" value={selectedPatient.bedType} badge />
                  <InfoItem label="Symptoms" value={selectedPatient.symptoms} />
                  <InfoItem label="Medical History" value={selectedPatient.medicalHistory} />
                </div>
              </div>

              {/* Request Information */}
              <div className="border-t pt-6">
                <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Request Details
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <InfoItem 
                    label="Requested At" 
                    value={new Date(selectedPatient.timestamp).toLocaleString()} 
                  />
                  <InfoItem 
                    label="Waiting Time" 
                    value={`${Math.floor((Date.now() - selectedPatient.timestamp) / 60000)} minutes`} 
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="border-t pt-6 flex gap-3">
                <Button 
                  onClick={handleAdmitPatient}
                  className="flex-1"
                >
                  ✅ Admit Patient
                </Button>
                <Button 
                  onClick={() => setSelectedPatient(null)}
                  variant="secondary"
                  className="flex-1"
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};

// Helper component for displaying information
const InfoItem = ({ label, value, fullWidth, badge }) => (
  <div className={fullWidth ? 'col-span-2' : ''}>
    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{label}</p>
    {badge ? (
      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
        {value}
      </span>
    ) : (
      <p className="text-gray-900 font-medium">{value}</p>
    )}
  </div>
);

export default PatientQueue;


