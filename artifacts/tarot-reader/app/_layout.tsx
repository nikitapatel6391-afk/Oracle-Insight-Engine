import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useCallback, useEffect, useState } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { ErrorBoundary } from "@/components/ErrorBoundary";
import { PremiumProvider } from "@/contexts/PremiumContext";
import { AdvancedProvider } from "@/contexts/AdvancedContext";
import { UserProvider, useUser } from "@/contexts/UserContext";
import { SplashLoader } from "@/components/SplashLoader";
import { AccountSetup } from "@/components/AccountSetup";

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

type AppState = "splash" | "onboarding" | "ready";

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerBackTitle: "Back" }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}

function AppLaunchController({ children }: { children: React.ReactNode }) {
  const { hasOnboarded, isLoading } = useUser();
  const [appState, setAppState] = useState<AppState>("splash");

  const handleSplashDone = useCallback(() => {
    if (isLoading) return;
    setAppState(hasOnboarded ? "ready" : "onboarding");
  }, [hasOnboarded, isLoading]);

  const handleOnboardingDone = useCallback(() => {
    setAppState("ready");
  }, []);

  // If the user resets their account while in "ready" state, show onboarding again
  useEffect(() => {
    if (appState === "ready" && !hasOnboarded && !isLoading) {
      setAppState("onboarding");
    }
  }, [hasOnboarded, isLoading, appState]);

  return (
    <>
      {children}
      {appState === "splash" && (
        <SplashLoader onDone={handleSplashDone} />
      )}
      {appState === "onboarding" && (
        <AccountSetup onComplete={handleOnboardingDone} />
      )}
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <PremiumProvider>
          <AdvancedProvider>
            <UserProvider>
              <QueryClientProvider client={queryClient}>
                <GestureHandlerRootView>
                  <KeyboardProvider>
                    <AppLaunchController>
                      <RootLayoutNav />
                    </AppLaunchController>
                  </KeyboardProvider>
                </GestureHandlerRootView>
              </QueryClientProvider>
            </UserProvider>
          </AdvancedProvider>
        </PremiumProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
