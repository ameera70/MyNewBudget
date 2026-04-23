import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    provideFirebaseApp(() =>
      initializeApp({
        apiKey: "AIzaSyAz3TeSeOJ6blw2kqPzQf1Yy6TNj-9HYOw",
  authDomain: "budgetflow-8b7d6.firebaseapp.com",
  projectId: "budgetflow-8b7d6",
  storageBucket: "budgetflow-8b7d6.firebasestorage.app",
  messagingSenderId: "918504846993",
  appId: "1:918504846993:web:17befb9089d07c62083130"
      })
    ),

    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore())
  ]
};