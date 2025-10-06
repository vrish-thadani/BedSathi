# Quick Start - Firebase Authentication Setup

## ✅ What's Already Done

1. ✅ Firebase installed (v11.10.0)
2. ✅ `.env.local` configured with your Firebase credentials
3. ✅ Firebase initialization in `lib/firebase.js`
4. ✅ Login screen updated with Google Sign-In
5. ✅ App.jsx updated to handle Firebase authentication
6. ✅ Auto-login on page refresh (Firebase auth persistence)

## 🚀 Next Steps

### Step 1: Enable Google Sign-In in Firebase Console

**IMPORTANT:** You must do this for Google Sign-In to work!

1. Go to: https://console.firebase.google.com/
2. Select project: **sem3pro**
3. Click **Authentication** (left sidebar)
4. Click **Sign-in method** tab
5. Click on **Google**
6. Toggle **Enable** to ON
7. Select a support email from dropdown
8. Click **Save**

### Step 2: Enable Email/Password (Optional)

1. In the same **Sign-in method** tab
2. Click on **Email/Password**
3. Toggle **Enable** to ON
4. Click **Save**

### Step 3: Start Your App

```bash
# Stop current dev server (Ctrl+C)
npm run dev
```

### Step 4: Test Login

1. Open http://localhost:3000
2. Click **"Login as User"**
3. Click **"Sign in with Google"**
4. Select your Google account
5. You should be logged in! ✅

## 🔧 Features

- **Google Sign-In**: One-click authentication
- **Email/Password**: Create account or sign in
- **Auto-login**: Stays logged in after page refresh
- **Secure Logout**: Signs out from Firebase properly

## 🐛 Troubleshooting

### "auth/operation-not-allowed"
- Google provider not enabled in Firebase Console
- Follow Step 1 above

### "auth/unauthorized-domain"
- Add `localhost` to authorized domains in Firebase Console
- Go to Authentication → Settings → Authorized domains

### "Popup blocked"
- Allow popups for localhost in your browser
- Or use redirect method instead of popup

## 📝 How It Works

1. User clicks "Sign in with Google"
2. Firebase opens Google authentication popup
3. User selects Google account
4. Firebase returns user data (email, name, photo)
5. App saves user state and shows dashboard
6. User stays logged in even after page refresh
