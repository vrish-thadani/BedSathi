import { db } from '../lib/firebase.js';
import { collection, doc, setDoc } from 'firebase/firestore';
import { MOCK_HOSPITALS } from '../constants.js';

// Initialize Firestore with hospital data
export const initializeFirestore = async () => {
  console.log('🔥 Initializing Firestore database...');
  
  try {
    // Add all hospitals to Firestore
    for (const hospital of MOCK_HOSPITALS) {
      const hospitalRef = doc(db, 'hospitals', hospital.id);
      
      const hospitalData = {
        name: hospital.name,
        location: hospital.location,
        beds: hospital.beds,
        reviews: hospital.reviews || [],
        contact: '+91-9876543210', // Default contact
        email: `admin@${hospital.name.toLowerCase().replace(/\s+/g, '')}.com`,
        adminEmails: [`admin@${hospital.name.toLowerCase().replace(/\s+/g, '')}.com`],
        subscription: 'free',
        subscriptionStatus: 'active',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      await setDoc(hospitalRef, hospitalData);
      console.log(`✅ Added: ${hospital.name}`);
    }
    
    console.log('🎉 Firestore initialization complete!');
    console.log(`📊 Total hospitals added: ${MOCK_HOSPITALS.length}`);
    
    return true;
  } catch (error) {
    console.error('❌ Error initializing Firestore:', error);
    throw error;
  }
};

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  initializeFirestore()
    .then(() => {
      console.log('Done!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Failed:', error);
      process.exit(1);
    });
}
