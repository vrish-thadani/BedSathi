import { getDatabase, ref, set, get, update, remove, onValue, push, child } from 'firebase/database';
import { app } from './firebase.js';

// Initialize Realtime Database
const db = getDatabase(app, 'https://sem3pro-default-rtdb.firebaseio.com/');

// ==================== HOSPITALS ====================

// Get all hospitals
export const getAllHospitals = async () => {
  try {
    const hospitalsRef = ref(db, 'hospitals');
    const snapshot = await get(hospitalsRef);
    
    if (snapshot.exists()) {
      const data = snapshot.val();
      return Object.keys(data).map(key => ({
        id: key,
        ...data[key]
      }));
    }
    return [];
  } catch (error) {
    console.error('Error getting hospitals:', error);
    throw error;
  }
};

// Get single hospital
export const getHospital = async (hospitalId) => {
  try {
    const hospitalRef = ref(db, `hospitals/${hospitalId}`);
    const snapshot = await get(hospitalRef);
    
    if (snapshot.exists()) {
      return { id: hospitalId, ...snapshot.val() };
    }
    return null;
  } catch (error) {
    console.error('Error getting hospital:', error);
    throw error;
  }
};

// Listen to hospitals real-time
export const subscribeToHospitals = (callback) => {
  const hospitalsRef = ref(db, 'hospitals');
  
  return onValue(hospitalsRef, (snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.val();
      const hospitals = Object.keys(data).map(key => ({
        id: key,
        ...data[key]
      }));
      callback(hospitals);
    } else {
      callback([]);
    }
  });
};

// Save/Update hospital
export const saveHospital = async (hospitalId, hospitalData) => {
  try {
    const hospitalRef = ref(db, `hospitals/${hospitalId}`);
    await set(hospitalRef, {
      ...hospitalData,
      updatedAt: Date.now()
    });
    return true;
  } catch (error) {
    console.error('Error saving hospital:', error);
    throw error;
  }
};

// Update hospital beds
export const updateHospitalBeds = async (hospitalId, bedType, count, updatedBy) => {
  try {
    const bedRef = ref(db, `hospitals/${hospitalId}/beds/${bedType}`);
    await set(bedRef, count);
    
    // Update timestamp
    const timestampRef = ref(db, `hospitals/${hospitalId}/updatedAt`);
    await set(timestampRef, Date.now());
    
    // Log the update
    await addBedUpdateLog(hospitalId, bedType, count, updatedBy);
    
    return true;
  } catch (error) {
    console.error('Error updating beds:', error);
    throw error;
  }
};

// ==================== BED UPDATES HISTORY ====================

// Add bed update log
export const addBedUpdateLog = async (hospitalId, bedType, newCount, updatedBy) => {
  try {
    const logsRef = ref(db, 'bedUpdates');
    const newLogRef = push(logsRef);
    
    await set(newLogRef, {
      hospitalId,
      bedType,
      newCount,
      updatedBy,
      timestamp: Date.now()
    });
    
    return newLogRef.key;
  } catch (error) {
    console.error('Error adding bed update log:', error);
  }
};

// Get bed update history
export const getBedUpdateHistory = async (hospitalId) => {
  try {
    const logsRef = ref(db, 'bedUpdates');
    const snapshot = await get(logsRef);
    
    if (snapshot.exists()) {
      const data = snapshot.val();
      const logs = Object.keys(data)
        .map(key => ({ id: key, ...data[key] }))
        .filter(log => log.hospitalId === hospitalId)
        .sort((a, b) => b.timestamp - a.timestamp);
      
      return logs;
    }
    return [];
  } catch (error) {
    console.error('Error getting bed update history:', error);
    throw error;
  }
};

// ==================== PATIENT REQUESTS ====================

// Add patient request
export const addPatientRequest = async (requestData) => {
  try {
    const requestsRef = ref(db, 'patientRequests');
    const newRequestRef = push(requestsRef);
    
    await set(newRequestRef, {
      ...requestData,
      status: 'pending',
      requestedAt: Date.now()
    });
    
    return newRequestRef.key;
  } catch (error) {
    console.error('Error adding patient request:', error);
    throw error;
  }
};

// Get all patient requests
export const getPatientRequests = async () => {
  try {
    const requestsRef = ref(db, 'patientRequests');
    const snapshot = await get(requestsRef);
    
    if (snapshot.exists()) {
      const data = snapshot.val();
      return Object.keys(data)
        .map(key => ({ id: key, ...data[key] }))
        .sort((a, b) => b.requestedAt - a.requestedAt);
    }
    return [];
  } catch (error) {
    console.error('Error getting patient requests:', error);
    throw error;
  }
};

// Subscribe to patient requests real-time
export const subscribeToPatientRequests = (callback) => {
  const requestsRef = ref(db, 'patientRequests');
  
  return onValue(requestsRef, (snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.val();
      const requests = Object.keys(data)
        .map(key => ({ id: key, ...data[key] }))
        .sort((a, b) => b.requestedAt - a.requestedAt);
      callback(requests);
    } else {
      callback([]);
    }
  });
};

// Update patient request status
export const updatePatientRequestStatus = async (requestId, status) => {
  try {
    const statusRef = ref(db, `patientRequests/${requestId}/status`);
    await set(statusRef, status);
    
    const timestampRef = ref(db, `patientRequests/${requestId}/updatedAt`);
    await set(timestampRef, Date.now());
    
    return true;
  } catch (error) {
    console.error('Error updating patient request:', error);
    throw error;
  }
};

// Delete patient request
export const deletePatientRequest = async (requestId) => {
  try {
    const requestRef = ref(db, `patientRequests/${requestId}`);
    await remove(requestRef);
    return true;
  } catch (error) {
    console.error('Error deleting patient request:', error);
    throw error;
  }
};

// ==================== REVIEWS ====================

// Add review
export const addReview = async (hospitalId, reviewData) => {
  try {
    const reviewsRef = ref(db, `hospitals/${hospitalId}/reviews`);
    const newReviewRef = push(reviewsRef);
    
    await set(newReviewRef, {
      ...reviewData,
      timestamp: Date.now()
    });
    
    return newReviewRef.key;
  } catch (error) {
    console.error('Error adding review:', error);
    throw error;
  }
};

// Get hospital reviews
export const getHospitalReviews = async (hospitalId) => {
  try {
    const reviewsRef = ref(db, `hospitals/${hospitalId}/reviews`);
    const snapshot = await get(reviewsRef);
    
    if (snapshot.exists()) {
      const data = snapshot.val();
      return Object.keys(data)
        .map(key => ({ id: key, ...data[key] }))
        .sort((a, b) => b.timestamp - a.timestamp);
    }
    return [];
  } catch (error) {
    console.error('Error getting reviews:', error);
    throw error;
  }
};

// ==================== USERS ====================

// Save user data
export const saveUserData = async (userId, userData) => {
  try {
    const userRef = ref(db, `users/${userId}`);
    await set(userRef, {
      ...userData,
      lastLogin: Date.now()
    });
    return true;
  } catch (error) {
    console.error('Error saving user data:', error);
    throw error;
  }
};

// Get user data
export const getUserData = async (userId) => {
  try {
    const userRef = ref(db, `users/${userId}`);
    const snapshot = await get(userRef);
    
    if (snapshot.exists()) {
      return snapshot.val();
    }
    return null;
  } catch (error) {
    console.error('Error getting user data:', error);
    throw error;
  }
};

// ==================== SUBSCRIPTIONS ====================

// Save subscription
export const saveSubscription = async (hospitalId, subscriptionData) => {
  try {
    const subRef = ref(db, `subscriptions/${hospitalId}`);
    await set(subRef, {
      ...subscriptionData,
      createdAt: Date.now()
    });
    
    // Update hospital subscription status
    const hospitalSubRef = ref(db, `hospitals/${hospitalId}/subscription`);
    await set(hospitalSubRef, subscriptionData.plan);
    
    return true;
  } catch (error) {
    console.error('Error saving subscription:', error);
    throw error;
  }
};

// Get hospital subscription
export const getHospitalSubscription = async (hospitalId) => {
  try {
    const subRef = ref(db, `subscriptions/${hospitalId}`);
    const snapshot = await get(subRef);
    
    if (snapshot.exists()) {
      return snapshot.val();
    }
    return null;
  } catch (error) {
    console.error('Error getting subscription:', error);
    throw error;
  }
};

// ==================== INITIALIZE DATABASE ====================

// Initialize database with mock data
export const initializeDatabase = async (hospitals) => {
  try {
    console.log('🔥 Initializing Realtime Database...');
    
    for (const hospital of hospitals) {
      await saveHospital(hospital.id, {
        name: hospital.name,
        location: hospital.location,
        beds: hospital.beds,
        reviews: hospital.reviews || [],
        contact: '+91-9876543210',
        email: `admin@${hospital.name.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '')}.com`,
        subscription: 'free',
        isActive: true,
        createdAt: Date.now(),
        updatedAt: Date.now()
      });
      console.log(`✅ Added: ${hospital.name}`);
    }
    
    console.log('🎉 Database initialization complete!');
    return true;
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    throw error;
  }
};

export default {
  getAllHospitals,
  getHospital,
  subscribeToHospitals,
  saveHospital,
  updateHospitalBeds,
  addBedUpdateLog,
  getBedUpdateHistory,
  addPatientRequest,
  getPatientRequests,
  subscribeToPatientRequests,
  updatePatientRequestStatus,
  deletePatientRequest,
  addReview,
  getHospitalReviews,
  saveUserData,
  getUserData,
  saveSubscription,
  getHospitalSubscription,
  initializeDatabase
};
