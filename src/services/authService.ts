// src/services/authService.ts
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';

// Sign up
export const signUp = async (email: string, password: string) => {
    return await auth().createUserWithEmailAndPassword(email, password);
};

// Sign in
export const signIn = async (email: string, password: string) => {
    return await auth().signInWithEmailAndPassword(email, password);
};

// Sign out
export const logOut = async () => {
    return await auth().signOut();
};

// Auth state listener
export const authStateListener = (
    callback: (user: FirebaseAuthTypes.User | null) => void
) => {
    return auth().onAuthStateChanged(callback);
};
