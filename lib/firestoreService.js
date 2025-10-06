import { db } from './firebase.js';
import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  addDoc, 
  query, 
  where, 
  orderBy,
  onSnapshot,
  serverTimestamp,
  deleteDoc
} from 'firebase/firestore';

// Collections
const COLLECTIONS = {
  HOSPITALS: 'hospitals',
  BED_UPDATES: 'bedUpdates',
  PATIENT_REQUESTS: 'patientRequests',
  REVIEWS: 'reviews',
  ADMINS: 'admins',
  SUBSCRIPTIONS: 'subscriptions',
  NOTIFICATIONS: 'notifications',
  ACTIVITY_LOGS: 'activityLogs'
};

// ==================== HOSPITALS ====================

// Get all hospitals
export const getAllHospitals = async () => {
  try {
    const hospitalsRef = collection(db, COLLECTIONS.HOSPITALS);
    const snapshot = await getDocs(hospitalsRef);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting hospitals:', error);
    throw error;
  }
};

// Get single hospital
export const getHospital = async (hospitalId) => {
  try {
    const hospitalRef = doc(db, COLLECTIONS.HOSPITALS, hospitalId);
    const snapshot = await getDoc(hospitalRef);
    if (snapshot.exists()) {
      return { id: snapshot.id, ...snapshot.data() };
    }
    return null;
  } catch (error) {
    console.error('Error getting hospital:', error);
    throw error;
  }
};

// Listen to hospitals real-time
export const subscribeToHospitals = (callback) => {
  const hospitalsRef = collection(db, COLLECTIONS.HOSPITALS);
  return onSnapshot(hospitalsRef, (snapshot) => {
    const hospitals = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(hospitals);
  });
};

// Update hospital beds
export const updateHospitalBeds = async (hospitalId, bedType, count, updatedBy) => {
  try {
    const hospitalRef = doc(db, COLLECTIONS.HOSPITALS, hospitalId);
    const hospital = await getDoc(hospitalRef);
    
    if (!hospital.exists()) {
      throw new Error('Hospital not found');
    }
    
    const previousCount = hospital.data().beds[bedType];
    
    // Update hospital beds
    await updateDoc(hospitalRef, {
      [`beds.${bedType}`]: count,
      updatedAt: serverTimestamp()
    });
    
    // Log the update
    await addBedUpdateLog(hospitalId, bedType, previousCount, count, updatedBy);
    
    return true;
  } catch (error) {
    console.error('Error updating beds:', error);
    throw error;
  }
};

// Create/Update hospital
export const saveHospital = async (hospitalId, hospitalData) => {
  try {
    const hospitalRef = doc(db, COLLECTIONS.HOSPITALS, hospitalId);
    await setDoc(hospitalRef, {
      ...hospitalData,
      updatedAt: serverTimestamp()
    }, { merge: true });
    return true;
  } catch (error) {
    console.error('Error saving hospital:', error);
    throw error;
  }
};

// ==================== BED UPDATES HISTORY ====================

// Add bed update log
export const addBedUpdateLog = async (hospitalId, bedType, previousCount, newCount, updatedBy) => {
  try {
    const logRef = collection(db, COLLECTIONS.BED_UPDATES);
    await addDoc(logRef, {
      hospitalId,
      bedType,
      previousCount,
      newCount,
      updatedBy,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    console.error('Error adding bed update log:', error);
  }
};

// Get bed update history for a hospital
export const getBedUpdateHistory = async (hospitalId, limit = 50) => {
  try {
    const logsRef = collection(db, COLLECTIONS.BED_UPDATES);
    const q = query(
      logsRef, 
      where('hospitalId', '==', hospitalId),
      orderBy('timestamp', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting bed update history:', error);
    throw error;
  }
};

// ==================== PATIENT REQUESTS ====================

// Add patient request
export const addPatientRequest = async (requestData) => {
  try {
    const requestRef = collection(db, COLLECTIONS.PATIENT_REQUESTS);
    const docRef = await addDoc(requestRef, {
      ...requestData,
      status: 'pending',
      requestedAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding patient request:', error);
    throw error;
  }
};

// Get patient requests
export const getPatientRequests = async (status = null) => {
  try {
    const requestsRef = collection(db, COLLECTIONS.PATIENT_REQUESTS);
    let q = query(requestsRef, orderBy('requestedAt', 'desc'));
    
    if (status) {
      q = query(requestsRef, where('status', '==', status), orderBy('requestedAt', 'desc'));
    }
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting patient requests:', error);
    throw error;
  }
};

// Subscribe to patient requests real-time
export const subscribeToPatientRequests = (callback) => {
  const requestsRef = collection(db, COLLECTIONS.PATIENT_REQUESTS);
  const q = query(requestsRef, orderBy('requestedAt', 'desc'));
  
  return onSnapshot(q, (snapshot) => {
    const requests = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(requests);
  });
};

// Update patient request status
export const updatePatientRequestStatus = async (requestId, status, assignedHospital = null) => {
  try {
    const requestRef = doc(db, COLLECTIONS.PATIENT_REQUESTS, requestId);
    const updateData = {
      status,
      updatedAt: serverTimestamp()
    };
    
    if (assignedHospital) {
      updateData.assignedHospital = assignedHospital;
    }
    
    await updateDoc(requestRef, updateData);
    return true;
  } catch (error) {
    console.error('Error updating patient request:', error);
    throw error;
  }
};

// ==================== REVIEWS ====================

// Add review
export const addReview = async (hospitalId, reviewData) => {
  try {
    const reviewRef = collection(db, COLLECTIONS.REVIEWS);
    await addDoc(reviewRef, {
      hospitalId,
      ...reviewData,
      timestamp: serverTimestamp(),
      verified: false
    });
    return true;
  } catch (error) {
    console.error('Error adding review:', error);
    throw error;
  }
};

// Get reviews for hospital
export const getHospitalReviews = async (hospitalId) => {
  try {
    const reviewsRef = collection(db, COLLECTIONS.REVIEWS);
    const q = query(
      reviewsRef,
      where('hospitalId', '==', hospitalId),
      orderBy('timestamp', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting reviews:', error);
    throw error;
  }
};

// ==================== SUBSCRIPTIONS ====================

// Create/Update subscription
export const saveSubscription = async (hospitalId, subscriptionData) => {
  try {
    const subRef = collection(db, COLLECTIONS.SUBSCRIPTIONS);
    await addDoc(subRef, {
      hospitalId,
      ...subscriptionData,
      createdAt: serverTimestamp()
    });
    
    // Update hospital subscription status
    const hospitalRef = doc(db, COLLECTIONS.HOSPITALS, hospitalId);
    await updateDoc(hospitalRef, {
      subscription: subscriptionData.plan,
      subscriptionStatus: subscriptionData.status
    });
    
    return true;
  } catch (error) {
    console.error('Error saving subscription:', error);
    throw error;
  }
};

// Get hospital subscription
export const getHospitalSubscription = async (hospitalId) => {
  try {
    const subsRef = collection(db, COLLECTIONS.SUBSCRIPTIONS);
    const q = query(
      subsRef,
      where('hospitalId', '==', hospitalId),
      where('status', '==', 'active'),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() };
    }
    return null;
  } catch (error) {
    console.error('Error getting subscription:', error);
    throw error;
  }
};

// ==================== ACTIVITY LOGS ====================

// Add activity log
export const addActivityLog = async (userId, action, details) => {
  try {
    const logRef = collection(db, COLLECTIONS.ACTIVITY_LOGS);
    await addDoc(logRef, {
      userId,
      action,
      details,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    console.error('Error adding activity log:', error);
  }
};

// ==================== NOTIFICATIONS ====================

// Add notification
export const addNotification = async (userId, notificationData) => {
  try {
    const notifRef = collection(db, COLLECTIONS.NOTIFICATIONS);
    await addDoc(notifRef, {
      userId,
      ...notificationData,
      read: false,
      timestamp: serverTimestamp()
    });
    return true;
  } catch (error) {
    console.error('Error adding notification:', error);
    throw error;
  }
};

// Get user notifications
export const getUserNotifications = async (userId) => {
  try {
    const notifsRef = collection(db, COLLECTIONS.NOTIFICATIONS);
    const q = query(
      notifsRef,
      where('userId', '==', userId),
      orderBy('timestamp', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting notifications:', error);
    throw error;
  }
};

// Mark notification as read
export const markNotificationRead = async (notificationId) => {
  try {
    const notifRef = doc(db, COLLECTIONS.NOTIFICATIONS, notificationId);
    await updateDoc(notifRef, { read: true });
    return true;
  } catch (error) {
    console.error('Error marking notification as read:', error);
    throw error;
  }
};

export default {
  getAllHospitals,
  getHospital,
  subscribeToHospitals,
  updateHospitalBeds,
  saveHospital,
  addBedUpdateLog,
  getBedUpdateHistory,
  addPatientRequest,
  getPatientRequests,
  subscribeToPatientRequests,
  updatePatientRequestStatus,
  addReview,
  getHospitalReviews,
  saveSubscription,
  getHospitalSubscription,
  addActivityLog,
  addNotification,
  getUserNotifications,
  markNotificationRead
};
