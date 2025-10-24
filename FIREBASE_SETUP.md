# Firebase Setup Instructions for Roomsyy

Your Roomsyy app is fully built and ready to use! You just need to enable a few Firebase services in your Firebase console.

## Current Status
✅ Firebase credentials configured
✅ All code implemented (frontend + backend)
✅ Real-time messaging, media uploads, XP system, all ready
🔄 Waiting for Firestore & Storage to be enabled

## Setup Steps (5 minutes)

### 1. Enable Firestore Database
1. Go to https://console.firebase.google.com/
2. Select your project
3. Click **Build** → **Firestore Database**
4. Click **Create database**
5. Choose **Start in test mode** (for development)
6. Select a location (choose one close to your users)
7. Click **Enable**

### 2. Configure Firestore Security Rules
Once Firestore is created, go to the **Rules** tab and paste these rules:

```
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - users can read all, write own
    match /users/{userId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Rooms collection - authenticated users can read/create
    match /rooms/{roomId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
    }
    
    // Messages - authenticated users can read/create
    match /messages/{messageId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow delete: if request.auth != null && 
                       resource.data.senderId == request.auth.uid;
    }
    
    // Typing indicators - authenticated users can read/write
    match /typing/{typingId} {
      allow read, write: if request.auth != null;
    }
    
    // Reports - authenticated users can create
    match /reports/{reportId} {
      allow create: if request.auth != null;
    }
  }
}
```

Click **Publish** to save the rules.

### 3. Enable Firebase Storage
1. In Firebase Console, click **Build** → **Storage**
2. Click **Get started**
3. Choose **Start in test mode**
4. Click **Next**, then **Done**

### 4. Configure Storage Security Rules
Go to the **Rules** tab in Storage and paste these rules:

```
rules_version = '2';

service firebase.storage {
  match /b/{bucket}/o {
    match /rooms/{roomId}/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && 
                      request.resource.size < 25 * 1024 * 1024;
    }
  }
}
```

Click **Publish**.

### 5. Enable Anonymous Authentication
1. Go to **Build** → **Authentication**
2. Click **Get started** (if not already enabled)
3. Go to **Sign-in method** tab
4. Click **Anonymous**
5. Toggle **Enable**
6. Click **Save**

## That's It!

Refresh your Roomsyy app and you should see:
- ✅ Age verification screen
- ✅ Nickname and avatar setup
- ✅ Home page with room creation
- ✅ Real-time chat with gradient message bubbles
- ✅ Media uploads (images, videos, files)
- ✅ Voice note recording
- ✅ XP and leveling system with confetti animations
- ✅ Profile page with badges
- ✅ All safety features (block, report)

## Testing Your App

1. **Create Your Profile**: Accept age verification → Choose nickname & avatar
2. **Create a Room**: Click "Create Room" → Fill in details → Get a 6-digit code
3. **Test Chat**: Send messages, upload images, record voice notes
4. **Earn XP**: Watch the confetti when you level up!
5. **Join Room**: Open in another browser/incognito → Join with code
6. **Test Features**: Try blocking, reporting, profile viewing

## Troubleshooting

**"Firestore connection errors" in console:**
- This means Firestore isn't enabled yet - follow Step 1 above

**"Anonymous sign-in failed":**
- Enable Anonymous authentication in Step 5

**"Media upload failed":**
- Enable Storage in Step 3

**Still having issues?**
- Check that all Firebase services are in the same region
- Make sure test mode is enabled for development
- Verify your environment secrets are correct in Replit

---

**Need to deploy to production later?**
You'll want to update the Firestore and Storage rules to be more restrictive before going live. The current rules are permissive for development/testing.
