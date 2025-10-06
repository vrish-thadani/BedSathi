# Firebase Setup Instructions

## Step 1: Create `.env.local` file

Create a file named `.env.local` in the root directory with the following content:

```env
VITE_FIREBASE_API_KEY=AIzaSyAPzDGk0FlXAeqH9oRA5rw9YsakubRlZzw
VITE_FIREBASE_AUTH_DOMAIN=sem3pro.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=sem3pro
VITE_FIREBASE_STORAGE_BUCKET=sem3pro.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=45954156455
VITE_FIREBASE_APP_ID=1:45954156455:web:da588cc8efcdd9f6165882
VITE_FIREBASE_MEASUREMENT_ID=G-H31ENTPSC6
```

## Step 2: Install Firebase

Run the following command to install Firebase:

```bash
npm install
```

## Step 3: Usage in Your Components

Import Firebase services in your components:

```javascript
import { auth, db, googleProvider } from '../lib/firebase.js';
import { signInWithPopup, signInWithEmailAndPassword } from 'firebase/auth';
```

### Example: Google Sign-In

```javascript
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase.js';

const handleGoogleSignIn = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    console.log('User signed in:', user);
    // Handle successful login
  } catch (error) {
    console.error('Error signing in with Google:', error);
  }
};
```

### Example: Email/Password Sign-In

```javascript
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../lib/firebase.js';

const handleEmailSignIn = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    console.log('User signed in:', user);
    // Handle successful login
  } catch (error) {
    console.error('Error signing in:', error);
  }
};
```

## Security Notes

- ✅ `.env.local` is already added to `.gitignore` and will NOT be committed to Git
- ✅ Firebase config is loaded from environment variables
- ✅ API keys are safe to expose in client-side code (Firebase uses security rules for protection)
- ⚠️ Make sure to configure Firebase Security Rules in your Firebase Console

## Next Steps

1. Set up Firebase Authentication in Firebase Console
2. Configure Firestore Database
3. Set up Security Rules for your database
4. Enable Google Sign-In provider in Firebase Console
