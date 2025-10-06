import React, { useState } from 'react';
import HospitalCard from './HospitalCard.jsx';
import HospitalDetailsModal from './HospitalDetailsModal.jsx';
import Button from './shared/Button.jsx';
import { LogoutIcon } from './shared/Icon.jsx';

const PublicDashboard = ({ hospitals, user, onLogout, onAddReview }) => {
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [allHospitals, setAllHospitals] = useState(hospitals);

  const handleOpenModal = (hospital) => {
    setSelectedHospital(hospital);
  };

  const handleAddReview = (hospitalId, review) => {
    const newReview = {
      ...review,
      id: `review-${Date.now()}`,
      timestamp: Date.now(),
    };

    setAllHospitals(currentHospitals => 
      currentHospitals.map(h => 
        h.id === hospitalId ? { ...h, reviews: [newReview, ...h.reviews] } : h
      )
    );
    
    if (onAddReview) {
      onAddReview(hospitalId, newReview);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <header className="flex justify-between items-center mb-8">
        <div>
            <h1 className="text-3xl font-bold text-primary">Bed Saathi</h1>
            <p className="text-gray-600">Live Hospital Bed Availability in Navi Mumbai</p>
        </div>
        <Button onClick={onLogout} variant="secondary" className="flex items-center gap-2">
            <LogoutIcon className="w-5 h-5"/>
            <span>Logout</span>
        </Button>
      </header>
      
      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {allHospitals.map(hospital => (
          <HospitalCard 
            key={hospital.id} 
            hospital={hospital}
            onViewDetails={handleOpenModal}
          />
        ))}
      </main>

      {selectedHospital && (
        <HospitalDetailsModal
          hospital={selectedHospital}
          user={user}
          onClose={() => setSelectedHospital(null)}
          onSubmitReview={handleAddReview}
        />
      )}
    </div>
  );
};
export default PublicDashboard;


