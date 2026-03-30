import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const PREMIUM_KEY = "@tarot_premium_status";

interface PremiumContextType {
  isPremium: boolean;
  isLoading: boolean;
  unlock: () => Promise<void>;
  revoke: () => Promise<void>;
}

const PremiumContext = createContext<PremiumContextType>({
  isPremium: false,
  isLoading: true,
  unlock: async () => {},
  revoke: async () => {},
});

export function PremiumProvider({ children }: { children: React.ReactNode }) {
  const [isPremium, setIsPremium] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(PREMIUM_KEY).then((value) => {
      setIsPremium(value === "true");
      setIsLoading(false);
    });
  }, []);

  const unlock = useCallback(async () => {
    await AsyncStorage.setItem(PREMIUM_KEY, "true");
    setIsPremium(true);
  }, []);

  const revoke = useCallback(async () => {
    await AsyncStorage.setItem(PREMIUM_KEY, "false");
    setIsPremium(false);
  }, []);

  return (
    <PremiumContext.Provider value={{ isPremium, isLoading, unlock, revoke }}>
      {children}
    </PremiumContext.Provider>
  );
}

export function usePremium() {
  return useContext(PremiumContext);
}
