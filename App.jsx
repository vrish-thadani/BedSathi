import React, { useState, useCallback, useEffect } from 'react';
import { Role } from './types.js';
import { MOCK_ADMIN_USER, MOCK_HOSPITALS } from './constants.js';
import LoginScreen from './components/LoginScreen.jsx';
import PublicDashboard from './components/PublicDashboard.jsx';
import AdminDashboard from './components/AdminDashboard.jsx';
import DatabaseSetup from './components/DatabaseSetup.jsx';
import { auth } from './lib/firebase.js';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { subscribeToHospitals as subscribeToFirestoreHospitals, updateHospitalBeds as updateFirestoreBeds } from './lib/firestoreService.js';
import { subscribeToHospitals, updateHospitalBeds } from './lib/realtimeDatabase.js';

const App = () => {
  const [user, setUser] = useState(null);
  const [hospitals, setHospitals] = useState(MOCK_HOSPITALS); // Use MOCK_HOSPITALS as default
  const [loading, setLoading] = useState(true);
  const [showDatabaseSetup, setShowDatabaseSetup] = useState(false); // Toggle for database setup
  const [useRealtimeDB, setUseRealtimeDB] = useState(true); // Use Realtime Database

  useEffect(() => {
    // Listen for Firebase auth state changes
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        // User is signed in with Firebase
        console.log('Firebase user detected:', firebaseUser);
        
        // Check localStorage for saved role (this is the source of truth)
        const savedRole = localStorage.getItem('userRole');
        const savedHospitalId = localStorage.getItem('hospitalId');
        
        // Only check email if there's a saved admin role
        if (savedRole === 'admin') {
          // Import AUTHORIZED_ADMIN_EMAILS to verify admin
          import('./constants.js').then(({ AUTHORIZED_ADMIN_EMAILS, ADMIN_HOSPITAL_MAP }) => {
            if (AUTHORIZED_ADMIN_EMAILS.includes(firebaseUser.email)) {
              // This is an admin user
              const hospitalId = savedHospitalId || ADMIN_HOSPITAL_MAP[firebaseUser.email] || MOCK_HOSPITALS[0].id;
              setUser({ 
                role: Role.Admin,
                email: firebaseUser.email,
                displayName: firebaseUser.displayName,
                photoURL: firebaseUser.photoURL,
                uid: firebaseUser.uid,
                hospitalId: hospitalId
              });
            } else {
              // Email not authorized, log them in as public
              localStorage.removeItem('userRole');
              localStorage.removeItem('hospitalId');
              setUser({ 
                role: Role.Public, 
                email: firebaseUser.email,
                displayName: firebaseUser.displayName,
                photoURL: firebaseUser.photoURL,
                uid: firebaseUser.uid
              });
            }
            setLoading(false);
          });
        } else {
          // No saved admin role, login as public user
          setUser({ 
            role: Role.Public, 
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            photoURL: firebaseUser.photoURL,
            uid: firebaseUser.uid
          });
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = useCallback((role, credentials) => {
    if (role === Role.Public) {
      // For Firebase authenticated users
      if (credentials && credentials.user) {
        const firebaseUser = credentials.user;
        setUser({ 
          role: Role.Public,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
          uid: firebaseUser.uid
        });
      } else {
        // For guest users (no authentication)
        setUser({ role: Role.Public });
      }
    } else if (role === Role.Admin && credentials) {
      // For Firebase authenticated admins
      if (credentials.user) {
        const firebaseUser = credentials.user;
        const hospitalId = credentials.hospitalId || MOCK_HOSPITALS[0].id;
        
        // Save to localStorage for persistence
        localStorage.setItem('userRole', 'admin');
        localStorage.setItem('hospitalId', hospitalId);
        
        setUser({ 
          role: Role.Admin, 
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
          uid: firebaseUser.uid,
          hospitalId: hospitalId
        });
      } else if (credentials.email === MOCK_ADMIN_USER.email && credentials.password === MOCK_ADMIN_USER.password) {
        // Fallback to mock admin credentials
        localStorage.setItem('userRole', 'admin');
        localStorage.setItem('hospitalId', MOCK_HOSPITALS[0].id);
        setUser({ role: Role.Admin, email: credentials.email, hospitalId: MOCK_HOSPITALS[0].id });
      } else {
        alert('Invalid admin credentials');
      }
    }
  }, []);

  const handleLogout = useCallback(async () => {
    try {
      // Sign out from Firebase if user is authenticated
      if (auth.currentUser) {
        await signOut(auth);
        console.log('User signed out from Firebase');
      }
      // Clear localStorage
      localStorage.removeItem('userRole');
      localStorage.removeItem('hospitalId');
      setUser(null);
    } catch (error) {
      console.error('Error signing out:', error);
      localStorage.removeItem('userRole');
      localStorage.removeItem('hospitalId');
      setUser(null);
    }
  }, []);

  // Subscribe to Realtime Database hospitals
  useEffect(() => {
    if (useRealtimeDB) {
      const unsubscribe = subscribeToHospitals((realtimeHospitals) => {
        if (realtimeHospitals.length > 0) {
          setHospitals(realtimeHospitals);
        }
      });
      return () => unsubscribe();
    }
  }, [useRealtimeDB]);

  const updateBedCount = useCallback(async (hospitalId, bedType, newCount) => {
    if (useRealtimeDB) {
      try {
        await updateHospitalBeds(hospitalId, bedType, newCount, user?.email);
      } catch (error) {
        console.error('Error updating beds:', error);
      }
    } else {
      // Fallback to local state
      setHospitals(prevHospitals => 
        prevHospitals.map(h => 
          h.id === hospitalId 
            ? { ...h, beds: { ...h.beds, [bedType]: Math.max(0, newCount) } } 
            : h
        )
      );
    }
  }, [useRealtimeDB, user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Show database setup if needed
  if (showDatabaseSetup) {
    return <DatabaseSetup onComplete={() => setShowDatabaseSetup(false)} />;
  }

  return (
    <div className="min-h-screen font-sans text-gray-800">
      {!user ? (
        <LoginScreen onLogin={handleLogin} />
      ) : user.role === Role.Public ? (
        <PublicDashboard hospitals={hospitals} user={user} onLogout={handleLogout} />
      ) : (
        <AdminDashboard 
          hospitals={hospitals} 
          adminUser={user} 
          onLogout={handleLogout}
          onUpdateBedCount={updateBedCount} 
        />
      )}
    </div>
  );
};

export default App;


