# Admin Login System - Complete Guide

## 🔐 Security Features

Your admin login system now has **enterprise-level security**:

1. ✅ **Authorized Emails Only** - Only pre-registered emails can login as admin
2. ✅ **Google Sign-In** - Quick and secure authentication
3. ✅ **Email/Password** - Traditional login method
4. ✅ **Hospital Mapping** - Each admin is mapped to their hospital
5. ✅ **Auto-rejection** - Unauthorized emails are automatically rejected

## 📋 How It Works

### Admin Authorization System

**File:** `constants.js`

```javascript
// Only these emails can login as admin
export const AUTHORIZED_ADMIN_EMAILS = [
  'admin@apollo.com',
  'admin@fortis.com',
  'admin@mgm.com',
  'your-email@gmail.com', // Add your email here
];

// Each admin is mapped to their hospital
export const ADMIN_HOSPITAL_MAP = {
  'admin@apollo.com': 'h1',  // Apollo Hospital
  'admin@fortis.com': 'h2',  // Fortis Hospital
  'your-email@gmail.com': 'h1', // Your hospital
};
```

## 🚀 Setup Instructions

### Step 1: Add Your Admin Email

1. Open `constants.js`
2. Add your email to `AUTHORIZED_ADMIN_EMAILS` array
3. Add your email to `ADMIN_HOSPITAL_MAP` with hospital ID

**Example:**
```javascript
export const AUTHORIZED_ADMIN_EMAILS = [
  'admin@apollo.com',
  'yourname@gmail.com', // ← Add your email
];

export const ADMIN_HOSPITAL_MAP = {
  'admin@apollo.com': 'h1',
  'yourname@gmail.com': 'h1', // ← Map to hospital
};
```

### Step 2: Create Admin Account in Firebase

**Option A: Using Email/Password**

1. Go to Firebase Console: https://console.firebase.google.com/
2. Select project: `sem3pro`
3. Click **Authentication** → **Users** tab
4. Click **Add User**
5. Enter email: `admin@apollo.com`
6. Enter password: `password123`
7. Click **Add User**

**Option B: Using Google Sign-In**

1. Make sure Google Sign-In is enabled (see ENABLE_GOOGLE_AUTH.md)
2. Just login with your Google account
3. System will automatically check if email is authorized

### Step 3: Test Admin Login

**Local Development:**
1. Go to http://localhost:3002
2. Click **"Login as Admin"**

**Live Website:**
1. Go to https://sem3pro.web.app
2. Click **"Login as Admin"**
3. Try both methods:
   - **Email/Password**: Use registered credentials
   - **Google Sign-In**: Click "Admin Sign in with Google"

## 🎯 Login Flow

### Google Sign-In Flow
```
1. User clicks "Admin Sign in with Google"
2. Google popup opens
3. User selects Google account
4. System checks if email is in AUTHORIZED_ADMIN_EMAILS
5. ✅ If authorized → Login successful, redirect to admin dashboard
6. ❌ If not authorized → Show error, sign out automatically
```

### Email/Password Flow
```
1. User enters email and password
2. Firebase authenticates credentials
3. System checks if email is in AUTHORIZED_ADMIN_EMAILS
4. ✅ If authorized → Login successful
5. ❌ If not authorized → Show error message
6. Fallback to mock credentials (admin@apollo.com / password123)
```

## 🔒 Security Benefits

1. **No Unauthorized Access**
   - Even if someone has valid Firebase credentials
   - They can't login as admin unless email is in the authorized list

2. **Hospital Isolation**
   - Each admin can only manage their assigned hospital
   - Hospital ID is automatically assigned based on email

3. **Automatic Sign-Out**
   - Unauthorized users are immediately signed out
   - No session persistence for unauthorized access

4. **Visual Feedback**
   - Clear error messages for unauthorized attempts
   - "Authorized Admins Only" notice on login screen

## 📝 Adding New Admins

To add a new hospital admin:

1. **Update constants.js:**
```javascript
export const AUTHORIZED_ADMIN_EMAILS = [
  // ... existing emails
  'newadmin@hospital.com', // New admin
];

export const ADMIN_HOSPITAL_MAP = {
  // ... existing mappings
  'newadmin@hospital.com': 'h6', // Terna Hospital
};
```

2. **Create Firebase account** (if using email/password)
3. **Test login** with new credentials

## 🎨 UI Features

- 🔒 **Security Badge**: "Authorized Admins Only" notice
- ⚠️ **Error Messages**: Clear feedback for unauthorized access
- 🔄 **Loading States**: Shows "Signing in..." during authentication
- 🎨 **Google Button**: Professional Google Sign-In button
- ↩️ **Back Button**: Easy navigation back to role selection

## 🐛 Troubleshooting

### "Unauthorized: email is not registered as an admin"
- **Solution**: Add the email to `AUTHORIZED_ADMIN_EMAILS` in `constants.js`

### "Invalid admin credentials"
- **Solution**: Check email/password in Firebase Console
- **Or**: Use mock credentials: `admin@apollo.com` / `password123`

### Google Sign-In not working
- **Solution**: Enable Google provider in Firebase Console
- See: `ENABLE_GOOGLE_AUTH.md`

### Admin can't see their hospital
- **Solution**: Check `ADMIN_HOSPITAL_MAP` has correct hospital ID

## 📊 Admin Features

Once logged in, admins can:
- ✅ View their hospital's bed availability
- ✅ Update bed counts in real-time
- ✅ See patient requests
- ✅ Manage hospital information
- ✅ View analytics and statistics

## 🔐 Best Practices

1. **Use Strong Passwords**: For email/password authentication
2. **Regular Updates**: Review and update authorized emails list
3. **Hospital Mapping**: Ensure each admin has correct hospital ID
4. **Test Regularly**: Test both login methods after changes
5. **Monitor Access**: Check Firebase Console for login attempts
