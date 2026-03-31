import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ADVANCED_KEY = "@tarot_advanced_status";

interface AdvancedContextType {
  isAdvanced: boolean;
  isLoading: boolean;
  unlock: () => Promise<void>;
  revoke: () => Promise<void>;
}

const AdvancedContext = createContext<AdvancedContextType>({
  isAdvanced: false,
  isLoading: true,
  unlock: async () => {},
  revoke: async () => {},
});

export function AdvancedProvider({ children }: { children: React.ReactNode }) {
  const [isAdvanced, setIsAdvanced] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(ADVANCED_KEY).then((value) => {
      setIsAdvanced(value === "true");
      setIsLoading(false);
    });
  }, []);

  const unlock = useCallback(async () => {
    await AsyncStorage.setItem(ADVANCED_KEY, "true");
    setIsAdvanced(true);
  }, []);

  const revoke = useCallback(async () => {
    await AsyncStorage.setItem(ADVANCED_KEY, "false");
    setIsAdvanced(false);
  }, []);

  return (
    <AdvancedContext.Provider value={{ isAdvanced, isLoading, unlock, revoke }}>
      {children}
    </AdvancedContext.Provider>
  );
}

export function useAdvanced() {
  return useContext(AdvancedContext);
}
