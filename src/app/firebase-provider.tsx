'use client';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { initializeFirebase } from '@/firebase';
import { ReactNode } from 'react';

export default function FirebaseProvider({ children }: { children: ReactNode }) {
    const { app, firestore, auth } = initializeFirebase();

    return (
        <FirebaseClientProvider app={app} auth={auth} firestore={firestore}>
            {children}
        </FirebaseClientProvider>
    );
}
