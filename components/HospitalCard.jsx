import React from 'react';
import Card from './shared/Card.jsx';
import Button from './shared/Button.jsx';
import { BedIcon, OxygenIcon, HeartIcon, VentilatorIcon } from './shared/Icon.jsx';

const BedInfo = ({ icon, label, count }) => {
    const color = count > 5 ? 'text-green-600' : count > 0 ? 'text-yellow-600' : 'text-red-600';
    return (
        <div className={`flex items-center gap-2 text-sm ${color}`}>
            {icon}
            <span>{label}:</span>
            <span className="font-bold">{count}</span>
        </div>
    );
};

const getStatus = (beds) => {
  const totalBeds = Object.values(beds).reduce((sum, count) => sum + count, 0);
  if (totalBeds === 0) return { text: 'Full', color: 'bg-alert' };
  if (totalBeds < 10) return { text: 'Limited', color: 'bg-warning' };
  return { text: 'Available', color: 'bg-success' };
};

const HospitalCard = ({ hospital, onViewDetails }) => {
  const status = getStatus(hospital.beds);

  return (
    <Card className="flex flex-col justify-between !p-0">
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
            <div>
                <h3 className="text-lg font-bold text-primary">{hospital.name}</h3>
                <p className="text-sm text-gray-500">{hospital.location}</p>
            </div>
            <span className={`px-3 py-1 text-xs font-semibold text-white rounded-full ${status.color}`}>
                {status.text}
            </span>
        </div>
      
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4">
            <BedInfo icon={<BedIcon className="w-5 h-5"/>} label="General" count={hospital.beds.general} />
            <BedInfo icon={<OxygenIcon className="w-5 h-5"/>} label="Oxygen" count={hospital.beds.oxygen} />
            <BedInfo icon={<HeartIcon className="w-5 h-5"/>} label="ICU" count={hospital.beds.icu} />
            <BedInfo icon={<VentilatorIcon className="w-5 h-5"/>} label="Ventilator" count={hospital.beds.ventilator} />
        </div>
      </div>

      <div className="bg-gray-50 px-5 py-3 border-t">
         <Button onClick={() => onViewDetails(hospital)} variant="secondary" className="w-full text-sm !py-1.5">
            View & Add Reviews
        </Button>
      </div>
    </Card>
  );
};

export default HospitalCard;


