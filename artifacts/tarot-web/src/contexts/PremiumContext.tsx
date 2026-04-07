import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";

const PREMIUM_KEY = "tarot_premium_status";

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

export function PremiumProvider({ children }: { children: ReactNode }) {
  const [isPremium, setIsPremium] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const value = localStorage.getItem(PREMIUM_KEY);
    setIsPremium(value === "true");
    setIsLoading(false);
  }, []);

  const unlock = useCallback(async () => {
    localStorage.setItem(PREMIUM_KEY, "true");
    setIsPremium(true);
  }, []);

  const revoke = useCallback(async () => {
    localStorage.setItem(PREMIUM_KEY, "false");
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
