'use client';
import { FirebaseProvider } from '@/firebase/provider';
import { initializeFirebase } from '@/firebase';
import { ReactNode, useState, useEffect } from 'react';
import type { FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';

interface FirebaseInstances {
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
}

export function FirebaseClientProvider({ children }: { children: ReactNode }) {
    const [instances, setInstances] = useState<FirebaseInstances | null>(null);

    useEffect(() => {
        // Initialize Firebase on the client only
        const { app, auth, firestore } = initializeFirebase();
        setInstances({ app, auth, firestore });
    }, []);

    if (!instances) {
        // You can return a loading spinner here if needed
        return null;
    }

    return (
        <FirebaseProvider app={instances.app} auth={instances.auth} firestore={instances.firestore}>
            {children}
        </FirebaseProvider>
    );
}
