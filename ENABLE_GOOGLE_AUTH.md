# Enable Google Authentication in Firebase

To make Google Sign-In work, you need to enable it in your Firebase Console:

## Steps:

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com/
   - Select your project: `sem3pro`

2. **Navigate to Authentication**
   - Click on "Authentication" in the left sidebar
   - Click on "Sign-in method" tab

3. **Enable Google Provider**
   - Find "Google" in the list of providers
   - Click on it
   - Toggle "Enable" to ON
   - Add your project support email
   - Click "Save"

4. **Enable Email/Password Provider (Optional)**
   - Find "Email/Password" in the list
   - Click on it
   - Toggle "Enable" to ON
   - Click "Save"

5. **Add Authorized Domains**
   - In the same "Sign-in method" tab
   - Scroll down to "Authorized domains"
   - Make sure `localhost` is in the list (it should be by default)
   - For production, add your deployed domain

## Testing

After enabling Google Sign-In:
1. Restart your dev server (`npm run dev`)
2. Click "Login as User"
3. Click "Sign in with Google"
4. You should see the Google Sign-In popup

## Troubleshooting

If you see errors:
- **"auth/operation-not-allowed"**: Google provider not enabled in Firebase Console
- **"auth/unauthorized-domain"**: Add your domain to authorized domains
- **"auth/popup-blocked"**: Browser blocked the popup, allow popups for localhost
