
import { UserProfile, DailyLog } from '../types';
import { auth, db, googleProvider } from '../lib/firebase';
import { signInWithPopup, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, collection, addDoc, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import { generateInsights } from '../lib/gemini';

export const authService = {
  loginGoogle: async (): Promise<UserProfile> => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return await handleUserAuth(result.user);
    } catch (error) {
      console.error("Google Sign-In Error", error);
      throw error;
    }
  },

  signupEmail: async (data: { email: string; password: string; name: string }): Promise<UserProfile> => {
    try {
      const { createUserWithEmailAndPassword, updateProfile } = await import('firebase/auth');
      const result = await createUserWithEmailAndPassword(auth, data.email, data.password);
      await updateProfile(result.user, { displayName: data.name });
      return await handleUserAuth(result.user, data.name);
    } catch (error) {
       console.error("Email Signup Error", error);
       throw error;
    }
  },

  loginEmail: async (data: { email: string; password: string }): Promise<UserProfile> => {
    try {
      const { signInWithEmailAndPassword } = await import('firebase/auth');
      const result = await signInWithEmailAndPassword(auth, data.email, data.password);
      return await handleUserAuth(result.user);
    } catch (error) {
      console.error("Email Login Error", error);
      throw error;
    }
  },
  
  logout: async () => {
    await signOut(auth);
  },
};

// Helper to centralize profile fetching/creation
async function handleUserAuth(user: any, displayNameOverride?: string): Promise<UserProfile> {
      // Check if user profile exists in Firestore
      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        return userDoc.data() as UserProfile;
      } else {
        // Create new profile if not exists
        const newProfile: UserProfile = {
          id: user.uid,
          email: user.email || '',
          name: displayNameOverride || user.displayName || 'User',
          height: 0,
          weight: 0,
          age: 0,
          gender: 'other',
          prakriti: {
            vata: 33,
            pitta: 33,
            kapha: 34,
            primary: 'Tridoshic'
          },
        };
        await setDoc(userDocRef, newProfile);
        return newProfile;
      }
}

export const userService = {
  getUser: async (uid: string): Promise<UserProfile | null> => {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? (docSnap.data() as UserProfile) : null;
  },

  updateProfile: async (id: string, data: Partial<UserProfile>): Promise<UserProfile> => {
    const docRef = doc(db, 'users', id);
    await updateDoc(docRef, data);
    const updated = await getDoc(docRef);
    return updated.data() as UserProfile;
  },
};

export const logService = {
  submitDailyLog: async (userId: string, log: DailyLog): Promise<boolean> => {
    try {
      // Remove undefined values which Firestore does not support
      const sanitizedLog = JSON.parse(JSON.stringify(log));
      
      // Add to a subcollection 'logs' under the user
      const logsRef = collection(db, 'users', userId, 'logs');
      await addDoc(logsRef, sanitizedLog);
      return true;
    } catch (error) {
      console.error("Submit Log Error", error);
      return false;
    }
  },

  getWeeklyLogs: async (userId: string): Promise<DailyLog[]> => {
    try {
      const logsRef = collection(db, 'users', userId, 'logs');
      const q = query(logsRef, orderBy('date', 'desc'), limit(7));
      const querySnapshot = await getDocs(q);
      
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as DailyLog));
    } catch (error) {
      console.error("Get Weekly Logs Error", error);
      return [];
    }
  },
};

export const analysisService = {
  getInsights: async (userId: string) => {
    try {
      // Fetch user profile to be sure we have latest
      const userRef = doc(db, 'users', userId);
      const userSnap = await getDoc(userRef);
      const userProfile = userSnap.data() as UserProfile;

      // Fetch latest log
      const logsRef = collection(db, 'users', userId, 'logs');
      const q = query(logsRef, orderBy('date', 'desc'), limit(1));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        return {
          balance: { vata: 0, pitta: 0, kapha: 0 },
          recommendations: ["No daily logs found. Please submit a daily entry to get insights."]
        };
      }

      const latestLog = querySnapshot.docs[0].data() as DailyLog;
      return await generateInsights(userProfile, latestLog);
    } catch (error) {
      console.error("Error getting insights:", error);
      throw error;
    }
  },
};
