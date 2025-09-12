// src/config/firebase.ts
import '@react-native-firebase/app';
import auth from '@react-native-firebase/auth';

// This ensures Firebase is initialized before using auth
export const firebaseAuth = auth;