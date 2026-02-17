
export interface UserProfile {
  id: string;
  email: string;
  name: string;
  height: number; // cm
  weight: number; // kg
  age: number;
  gender: 'male' | 'female' | 'other';
  prakriti: {
    vata: number;
    pitta: number;
    kapha: number;
    primary: string; // e.g., 'Vata-Pitta'
  };
  lifestyle?: string;
}

export interface DailyLog {
  id: string;
  date: string;
  energyLevel: number; // 1-10
  sleepHours: number;
  sleepQuality: string;
  routine: string;
  food: string;
  biologicalContext?: {
    menstruation: boolean;
    crampSeverity?: number;
  };
}

export interface AppState {
  user: UserProfile | null;
  logs: DailyLog[];
  isAuthenticated: boolean;
  login: (user: UserProfile) => void;
  logout: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  addLog: (log: DailyLog) => void;
}
