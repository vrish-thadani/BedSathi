import { PatientSeverity } from './types.js';

export const MOCK_ADMIN_USER = {
  email: 'admin@apollo.com',
  password: 'password123',
};

// Authorized Admin Emails - Only these emails can login as admin via Google
export const AUTHORIZED_ADMIN_EMAILS = [
  'admin@apollo.com',
  'admin@fortis.com',
  'admin@mgm.com',
  'admin@dypatil.com',
  'admin@reliance.com',
  // Personal admin emails
  'vrishthadani14@gmail.com', // Vrish Thadani - Main Admin
];

// Map admin emails to their hospital IDs
export const ADMIN_HOSPITAL_MAP = {
  'admin@apollo.com': 'h1',
  'admin@fortis.com': 'h2',
  'admin@mgm.com': 'h3',
  'admin@dypatil.com': 'h4',
  'admin@reliance.com': 'h5',
  'vrishthadani14@gmail.com': 'h1', // Apollo Hospital - Main Admin
};

export const MOCK_HOSPITALS = [
  { id: 'h1', name: 'Apollo Hospital', location: 'Nerul', beds: { general: 15, oxygen: 8, icu: 5, ventilator: 2 }, reviews: [{id: 'r1', author: 'R. Sharma', rating: 5, comment: 'Excellent care and facilities.', timestamp: Date.now()}] },
  { id: 'h2', name: 'Fortis Hiranandani Hospital', location: 'Vashi', beds: { general: 20, oxygen: 10, icu: 7, ventilator: 4 }, reviews: [] },
  { id: 'h3', name: 'MGM Hospital', location: 'Vashi', beds: { general: 5, oxygen: 2, icu: 0, ventilator: 0 }, reviews: [] },
  { id: 'h4', name: 'D Y Patil Hospital', location: 'Nerul', beds: { general: 30, oxygen: 15, icu: 10, ventilator: 5 }, reviews: [] },
  { id: 'h5', name: 'Reliance Hospital', location: 'Kopar Khairane', beds: { general: 12, oxygen: 6, icu: 3, ventilator: 1 }, reviews: [] },
  { id: 'h6', name: 'Terna Speciality Hospital', location: 'Nerul', beds: { general: 8, oxygen: 4, icu: 2, ventilator: 1 }, reviews: [] },
  { id: 'h7', name: 'Indravati Hospital', location: 'Airoli', beds: { general: 10, oxygen: 5, icu: 0, ventilator: 0 }, reviews: [] },
  { id: 'h8', name: 'Surya Hospital', location: 'Seawoods', beds: { general: 18, oxygen: 9, icu: 4, ventilator: 2 }, reviews: [] },
  { id: 'h9', name: 'MITR Hospital', location: 'Kharghar', beds: { general: 22, oxygen: 11, icu: 6, ventilator: 3 }, reviews: [] },
  { id: 'h10', name: 'Motherhood Hospital', location: 'Kharghar', beds: { general: 7, oxygen: 3, icu: 1, ventilator: 0 }, reviews: [] },
  { id: 'h11', name: 'Lakshdeep Hospital', location: 'Vashi', beds: { general: 14, oxygen: 7, icu: 3, ventilator: 1 }, reviews: [] },
  { id: 'h12', name: 'Sterling Wockhardt Hospital', location: 'Vashi', beds: { general: 25, oxygen: 12, icu: 8, ventilator: 4 }, reviews: [] },
  { id: 'h13', name: 'MPCT Hospital', location: 'Sanpada', beds: { general: 13, oxygen: 6, icu: 2, ventilator: 1 }, reviews: [] },
  { id: 'h14', name: 'Advanced Centre for Treatment', location: 'Kharghar', beds: { general: 35, oxygen: 20, icu: 12, ventilator: 6 }, reviews: [] },
  { id: 'h15', name: 'Acharyashri Nanesh Hospital', location: 'Belapur', beds: { general: 11, oxygen: 5, icu: 3, ventilator: 1 }, reviews: [] },
  { id: 'h16', name: 'Seawoods Hospital', location: 'Seawoods', beds: { general: 9, oxygen: 4, icu: 2, ventilator: 0 }, reviews: [] },
  { id: 'h17', name: 'Parth Hospital', location: 'Panvel', beds: { general: 16, oxygen: 8, icu: 4, ventilator: 2 }, reviews: [] },
  { id: 'h18', name: 'Life Line Hospital', location: 'Panvel', beds: { general: 19, oxygen: 9, icu: 5, ventilator: 2 }, reviews: [] },
  { id: 'h19', name: 'Dr. Mahajan Hospital', location: 'Kopar Khairane', beds: { general: 6, oxygen: 3, icu: 1, ventilator: 0 }, reviews: [] },
  { id: 'h20', name: 'Om Navjeevan Hospital', location: 'Kharghar', beds: { general: 21, oxygen: 10, icu: 5, ventilator: 3 }, reviews: [] },
  { id: 'h21', name: 'Siddharth Hospital', location: 'Airoli', beds: { general: 10, oxygen: 5, icu: 2, ventilator: 1 }, reviews: [] },
  { id: 'h22', name: 'Yewale Hospital', location: 'Vashi', beds: { general: 12, oxygen: 6, icu: 3, ventilator: 1 }, reviews: [] },
  { id: 'h23', name: 'Gandhi Hospital', location: 'Panvel', beds: { general: 14, oxygen: 7, icu: 4, ventilator: 2 }, reviews: [] },
  { id: 'h24', name: 'Sushrusha Hospital', location: 'Nerul', beds: { general: 17, oxygen: 8, icu: 4, ventilator: 2 }, reviews: [] },
  { id: 'h25', name: 'Sai Snehdeep Hospital', location: 'Kopar Khairane', beds: { general: 10, oxygen: 0, icu: 0, ventilator: 0 }, reviews: [] },
  { id: 'h26', name: 'NeuroGen Brain & Spine Institute', location: 'Seawoods', beds: { general: 20, oxygen: 10, icu: 5, ventilator: 2 }, reviews: [] },
  { id: 'h27', name: 'Mangal Prabhu Hospital', location: 'Juinagar', beds: { general: 15, oxygen: 7, icu: 3, ventilator: 1 }, reviews: [] },
  { id: 'h28', name: 'Shushrusha Hospital', location: 'Airoli', beds: { general: 13, oxygen: 6, icu: 3, ventilator: 1 }, reviews: [] },
  { id: 'h29', name: 'Meditop Hospital', location: 'Kamothe', beds: { general: 11, oxygen: 5, icu: 2, ventilator: 1 }, reviews: [] },
  { id: 'h30', name: 'Apex Hospital', location: 'Kalamboli', beds: { general: 18, oxygen: 9, icu: 4, ventilator: 2 }, reviews: [] }
];

export const MOCK_PATIENT_REQUESTS = [
    { 
        id: 'p1', 
        name: 'Aarav Gupta', 
        age: 45,
        gender: 'Male',
        contact: '+91-9876543210',
        email: 'aarav.gupta@email.com',
        address: 'Sector 15, Vashi, Navi Mumbai',
        severity: PatientSeverity.CRITICAL, 
        bedType: 'ICU',
        symptoms: 'Severe chest pain, difficulty breathing',
        medicalHistory: 'Hypertension, Diabetes',
        timestamp: Date.now() - 50000 
    },
    { 
        id: 'p2', 
        name: 'Priya Desai', 
        age: 32,
        gender: 'Female',
        contact: '+91-9876543211',
        email: 'priya.desai@email.com',
        address: 'Plot 23, Nerul, Navi Mumbai',
        severity: PatientSeverity.CRITICAL, 
        bedType: 'Ventilator',
        symptoms: 'High fever, severe cough, oxygen saturation low',
        medicalHistory: 'Asthma',
        timestamp: Date.now() - 20000 
    },
    { 
        id: 'p3', 
        name: 'Sanya Malhotra', 
        age: 28,
        gender: 'Female',
        contact: '+91-9876543212',
        email: 'sanya.m@email.com',
        address: 'Sector 8, Airoli, Navi Mumbai',
        severity: PatientSeverity.HIGH, 
        bedType: 'Oxygen',
        symptoms: 'Breathing difficulty, fever',
        medicalHistory: 'None',
        timestamp: Date.now() - 40000 
    },
    { 
        id: 'p4', 
        name: 'Vikram Singh', 
        age: 55,
        gender: 'Male',
        contact: '+91-9876543213',
        email: 'vikram.singh@email.com',
        address: 'Sector 12, Kharghar, Navi Mumbai',
        severity: PatientSeverity.MEDIUM, 
        bedType: 'General',
        symptoms: 'Mild fever, body ache',
        medicalHistory: 'Heart condition',
        timestamp: Date.now() - 30000 
    },
    { 
        id: 'p5', 
        name: 'Rohan Joshi', 
        age: 22,
        gender: 'Male',
        contact: '+91-9876543214',
        email: 'rohan.j@email.com',
        address: 'Sector 5, Seawoods, Navi Mumbai',
        severity: PatientSeverity.LOW, 
        bedType: 'General',
        symptoms: 'Minor injury, checkup required',
        medicalHistory: 'None',
        timestamp: Date.now() - 10000 
    },
];


