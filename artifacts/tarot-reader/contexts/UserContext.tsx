import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const USER_KEY = "@tarot_user_profile";
const ONBOARDED_KEY = "@tarot_onboarded";

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  experience: string;
  joinedAt: number;
}

interface UserContextType {
  user: UserProfile | null;
  hasOnboarded: boolean;
  isLoading: boolean;
  saveProfile: (profile: UserProfile) => Promise<void>;
  updateProfile: (partial: Partial<UserProfile>) => Promise<void>;
  resetProfile: () => Promise<void>;
}

const UserContext = createContext<UserContextType>({
  user: null,
  hasOnboarded: false,
  isLoading: true,
  saveProfile: async () => {},
  updateProfile: async () => {},
  resetProfile: async () => {},
});

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [profileRaw, onboarded] = await Promise.all([
          AsyncStorage.getItem(USER_KEY),
          AsyncStorage.getItem(ONBOARDED_KEY),
        ]);
        if (profileRaw) setUser(JSON.parse(profileRaw));
        setHasOnboarded(onboarded === "true");
      } catch {}
      setIsLoading(false);
    })();
  }, []);

  const saveProfile = useCallback(async (profile: UserProfile) => {
    await Promise.all([
      AsyncStorage.setItem(USER_KEY, JSON.stringify(profile)),
      AsyncStorage.setItem(ONBOARDED_KEY, "true"),
    ]);
    setUser(profile);
    setHasOnboarded(true);
  }, []);

  const updateProfile = useCallback(async (partial: Partial<UserProfile>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...partial };
      AsyncStorage.setItem(USER_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const resetProfile = useCallback(async () => {
    await Promise.all([
      AsyncStorage.removeItem(USER_KEY),
      AsyncStorage.removeItem(ONBOARDED_KEY),
    ]);
    setUser(null);
    setHasOnboarded(false);
  }, []);

  return (
    <UserContext.Provider value={{ user, hasOnboarded, isLoading, saveProfile, updateProfile, resetProfile }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
