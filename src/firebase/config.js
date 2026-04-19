import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Your Firebase project's credentials — get these from Firebase Console
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

// Initialize Firebase (boots up the connection)
const app = initializeApp(firebaseConfig);

// Get the Auth service from our Firebase app
export const auth = getAuth(app);
