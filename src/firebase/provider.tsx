'use client';

import { FirebaseApp } from 'firebase/app';
import { Auth } from 'firebase/auth';
import { Firestore } from 'firebase/firestore';
import { createContext, useContext } from 'react';

export const FirebaseContext = createContext<{
  app: FirebaseApp | null;
  firestore: Firestore | null;
  auth: Auth | null;
}>({ app: null, firestore: null, auth: null });

export const useFirebase = () => {
  return useContext(FirebaseContext);
};

export const useFirebaseApp = () => {
    const context = useContext(FirebaseContext);
    if (!context.app) {
        throw new Error('useFirebaseApp must be used within a FirebaseProvider');
    }
    return context.app;
}

export const useFirestore = () => {
    const context = useContext(FirebaseContext);
    if (!context.firestore) {
        throw new Error('useFirestore must be used within a FirebaseProvider');
    }
    return context.firestore;
}

export const useAuth = () => {
    const context = useContext(FirebaseContext);
    if (!context.auth) {
        throw new Error('useAuth must be used within a FirebaseProvider');
    }
    return context.auth;
}


export function FirebaseProvider({
  children,
  app,
  firestore,
  auth,
}: {
  children: React.ReactNode;
  app: FirebaseApp;
  firestore: Firestore;
  auth: Auth;
}) {
  return (
    <FirebaseContext.Provider value={{ app, firestore, auth }}>
      {children}
    </FirebaseContext.Provider>
  );
}
