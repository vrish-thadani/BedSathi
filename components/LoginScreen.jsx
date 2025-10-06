import React, { useState } from 'react';
import { Role } from '../types.js';
import Button from './shared/Button.jsx';
import Card from './shared/Card.jsx';
import { auth, googleProvider } from '../lib/firebase.js';
import { signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { AUTHORIZED_ADMIN_EMAILS, ADMIN_HOSPITAL_MAP } from '../constants.js';

const LoginScreen = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      // Try Firebase email/password authentication first
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;
      
      // Check if email is authorized admin
      if (AUTHORIZED_ADMIN_EMAILS.includes(firebaseUser.email)) {
        const hospitalId = ADMIN_HOSPITAL_MAP[firebaseUser.email] || 'h1';
        onLogin(Role.Admin, { 
          email: firebaseUser.email, 
          password,
          user: firebaseUser,
          hospitalId 
        });
      } else {
        setError('Unauthorized: This email is not registered as an admin.');
        await auth.signOut();
      }
    } catch (err) {
      console.error('Error signing in:', err);
      // Fallback to mock admin credentials
      onLogin(Role.Admin, { email, password });
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setSelectedRole(null);
    setEmail('');
    setPassword('');
    setError('');
  };

  // Initial role selection screen
  if (!selectedRole) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <header className="text-center mb-10">
          <h1 className="text-5xl font-bold text-primary">Bed Saathi</h1>
          <p className="text-xl text-gray-600 mt-2">Your Partner in Health Emergencies</p>
        </header>
        
        <div className="w-full max-w-4xl grid md:grid-cols-2 gap-8">
          <Card className="flex flex-col items-center justify-center text-center hover:shadow-xl transition-shadow cursor-pointer" onClick={() => setSelectedRole('user')}>
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Login as User</h2>
            <p className="text-gray-600 mb-6">View real-time bed availability across Navi Mumbai hospitals without an account.</p>
            <Button onClick={() => setSelectedRole('user')} className="w-full">
              Continue as User
            </Button>
          </Card>

          <Card className="flex flex-col items-center justify-center text-center hover:shadow-xl transition-shadow cursor-pointer" onClick={() => setSelectedRole('admin')}>
            <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-10 h-10 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Login as Admin</h2>
            <p className="text-gray-600 mb-6">Hospital administrators can manage and update bed availability in real-time.</p>
            <Button onClick={() => setSelectedRole('admin')} variant="secondary" className="w-full">
              Continue as Admin
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  // Admin Google Sign-In Handler
  const handleAdminGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;
      
      // Check if email is authorized admin
      if (AUTHORIZED_ADMIN_EMAILS.includes(firebaseUser.email)) {
        const hospitalId = ADMIN_HOSPITAL_MAP[firebaseUser.email] || 'h1';
        console.log('Admin signed in with Google:', firebaseUser);
        onLogin(Role.Admin, { 
          email: firebaseUser.email,
          user: firebaseUser,
          hospitalId 
        });
      } else {
        setError(`Unauthorized: ${firebaseUser.email} is not registered as an admin.`);
        await auth.signOut();
      }
    } catch (err) {
      console.error('Error signing in with Google:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // User login (with email/password and Google)
  if (selectedRole === 'user') {
    const handleUserLogin = async (e) => {
      e.preventDefault();
      setError('');
      setLoading(true);
      
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        console.log('User signed in:', userCredential.user);
        onLogin(Role.Public, { user: userCredential.user });
      } catch (err) {
        console.error('Error signing in:', err);
        // If user doesn't exist or wrong password, try to create new account
        if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password') {
          try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            console.log('New user created:', userCredential.user);
            onLogin(Role.Public, { user: userCredential.user });
          } catch (createErr) {
            console.error('Error creating user:', createErr);
            // Show user-friendly error
            if (createErr.code === 'auth/email-already-in-use') {
              setError('Wrong password. Please try again.');
            } else if (createErr.code === 'auth/weak-password') {
              setError('Password should be at least 6 characters.');
            } else {
              setError('Login failed. Please check your email and password.');
            }
          }
        } else {
          setError('Login failed. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    };

    const handleGoogleSignIn = async () => {
      setError('');
      setLoading(true);
      
      try {
        const result = await signInWithPopup(auth, googleProvider);
        console.log('User signed in with Google:', result.user);
        onLogin(Role.Public, { user: result.user });
      } catch (err) {
        console.error('Error signing in with Google:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <header className="text-center mb-10">
          <h1 className="text-5xl font-bold text-primary">Bed Saathi</h1>
          <p className="text-xl text-gray-600 mt-2">Your Partner in Health Emergencies</p>
        </header>
        
        <div className="w-full max-w-md">
          <Card>
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
              <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">User Login</h2>
            
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}
            
            <form onSubmit={handleUserLogin}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="user-email">
                  Email
                </label>
                <input
                  id="user-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="user@example.com"
                  className="shadow-sm appearance-none border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="user-password">
                  Password
                </label>
                <input
                  id="user-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="******************"
                  className="shadow-sm appearance-none border rounded-lg w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <Button type="submit" className="w-full mb-4" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <div className="relative mb-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 rounded-lg py-2 px-4 hover:bg-gray-50 transition-colors mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="text-gray-700 font-medium">Sign in with Google</span>
            </button>

            <button 
              type="button"
              onClick={handleBack}
              className="text-gray-600 hover:text-gray-800 text-sm underline w-full"
            >
              ← Back to login options
            </button>
          </Card>
        </div>
      </div>
    );
  }

  // Admin login (with credentials)
  if (selectedRole === 'admin') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <header className="text-center mb-10">
          <h1 className="text-5xl font-bold text-primary">Bed Saathi</h1>
          <p className="text-xl text-gray-600 mt-2">Your Partner in Health Emergencies</p>
        </header>
        
        <div className="w-full max-w-md">
          <Card>
            <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mb-4 mx-auto">
              <svg className="w-10 h-10 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Hospital Admin Login</h2>
            
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}
            
            <form onSubmit={handleAdminLogin}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@hospital.com"
                  className="shadow-sm appearance-none border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="******************"
                  className="shadow-sm appearance-none border rounded-lg w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <Button type="submit" variant="secondary" className="w-full mb-3" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
            
            <div className="relative mb-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <button
              onClick={handleAdminGoogleSignIn}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 rounded-lg py-2 px-4 hover:bg-gray-50 transition-colors mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="text-gray-700 font-medium">Admin Sign in with Google</span>
            </button>
            
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-800">
                <strong>🔒 Authorized Admins Only</strong><br/>
                Only pre-registered hospital admin emails can access this portal.
              </p>
            </div>
            
            <button 
              type="button"
              onClick={handleBack}
              className="text-gray-600 hover:text-gray-800 text-sm underline w-full mt-3"
            >
              ← Back to login options
            </button>
          </Card>
        </div>
      </div>
    );
  }
};

export default LoginScreen;


