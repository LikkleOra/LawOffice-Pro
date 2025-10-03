'use client';
import { FirebaseProvider } from '@/firebase/provider';
import { initializeFirebase } from '@/firebase';
import { ReactNode } from 'react';

export default function AppFirebaseProvider({ children }: { children: ReactNode }) {
    const { app, firestore, auth } = initializeFirebase();

    return (
        <FirebaseProvider app={app} auth={auth} firestore={firestore}>
            {children}
        </FirebaseProvider>
    );
}
