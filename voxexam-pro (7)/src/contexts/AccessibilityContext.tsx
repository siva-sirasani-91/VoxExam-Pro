import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';

interface AccessibilityState {
  mode: 'none' | 'visual' | 'physical' | 'speech';
  highContrast: boolean;
  largeFont: boolean;
  speechSpeed: number;
  speechPitch: number;
  voiceName: string;
}

interface AccessibilityContextType extends AccessibilityState {
  setMode: (mode: AccessibilityState['mode']) => void;
  setHighContrast: (val: boolean) => void;
  setLargeFont: (val: boolean) => void;
  setSpeechSpeed: (val: number) => void;
  setSpeechPitch: (val: number) => void;
  setVoiceName: (val: string) => void;
  isReady: boolean;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [state, setState] = useState<AccessibilityState>({
    mode: 'none',
    highContrast: false,
    largeFont: false,
    speechSpeed: 1,
    speechPitch: 1,
    voiceName: '',
  });

  // Load from Firestore on Auth change
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userDocRef = doc(db, 'users', user.uid);
        try {
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists()) {
            const data = userDoc.data();
            if (data.preferences) {
              setState(prev => ({ ...prev, ...data.preferences }));
            }
          } else {
            // Initialize user doc if it doesn't exist
            await setDoc(userDocRef, {
              uid: user.uid,
              email: user.email,
              displayName: user.displayName,
              role: 'student', // Default
              preferences: state,
              createdAt: new Date().toISOString()
            });
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.GET, `users/${user.uid}`);
        }
      }
      setIsReady(true);
    });

    return () => unsubscribe();
  }, []);

  const updatePreference = async (updates: Partial<AccessibilityState>) => {
    const newState = { ...state, ...updates };
    setState(newState);

    if (auth.currentUser) {
      const userDocRef = doc(db, 'users', auth.currentUser.uid);
      try {
        await setDoc(userDocRef, { preferences: updates }, { merge: true });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${auth.currentUser.uid}`);
      }
    }
  };

  const setMode = (mode: AccessibilityState['mode']) => updatePreference({ mode });
  const setHighContrast = (highContrast: boolean) => updatePreference({ highContrast });
  const setLargeFont = (largeFont: boolean) => updatePreference({ largeFont });
  const setSpeechSpeed = (speechSpeed: number) => updatePreference({ speechSpeed });
  const setSpeechPitch = (speechPitch: number) => updatePreference({ speechPitch });
  const setVoiceName = (voiceName: string) => updatePreference({ voiceName });

  useEffect(() => {
    const root = window.document.documentElement;
    if (state.highContrast) root.classList.add('high-contrast');
    else root.classList.remove('high-contrast');

    if (state.largeFont) root.classList.add('text-lg');
    else root.classList.remove('text-lg');
    
    if (state.mode === 'visual') root.classList.add('mode-visual');
    else root.classList.remove('mode-visual');
  }, [state.highContrast, state.largeFont, state.mode]);

  return (
    <AccessibilityContext.Provider value={{
      ...state,
      setMode,
      setHighContrast,
      setLargeFont,
      setSpeechSpeed,
      setSpeechPitch,
      setVoiceName,
      isReady
    }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) throw new Error('useAccessibility must be used within AccessibilityProvider');
  return context;
};
