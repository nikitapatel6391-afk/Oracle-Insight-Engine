import { BlurView } from "expo-blur";
import { isLiquidGlassAvailable } from "expo-glass-effect";
import { Tabs } from "expo-router";
import { Icon, Label, NativeTabs } from "expo-router/unstable-native-tabs";
import { SymbolView } from "expo-symbols";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { Platform, StyleSheet, View, useColorScheme } from "react-native";

import Colors from "@/constants/colors";
import { usePremium } from "@/contexts/PremiumContext";
import { useAdvanced } from "@/contexts/AdvancedContext";

function LockBadge() {
  return (
    <View style={styles.lockBadge}>
      <Feather name="lock" size={8} color={Colors.gold} />
    </View>
  );
}

function TabIcon({
  children,
  locked,
}: {
  children: React.ReactNode;
  locked: boolean;
}) {
  return (
    <View style={styles.tabIconWrapper}>
      {children}
      {locked && <LockBadge />}
    </View>
  );
}

// Order: A&S Cards | Oracle Reading | Client Notes | Oracle Guide | Tarot

function NativeTabLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <Icon sf={{ default: "rectangle.on.rectangle", selected: "rectangle.on.rectangle.fill" }} />
        <Label>A&S Cards</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="spread">
        <Icon sf={{ default: "shuffle", selected: "shuffle" }} />
        <Label>A&S Reading</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="notes">
        <Icon sf={{ default: "note.text", selected: "note.text" }} />
        <Label>Client Notes</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="guide">
        <Icon sf={{ default: "book", selected: "book.fill" }} />
        <Label>A&S Guide</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="tarot">
        <Icon sf={{ default: "sparkles", selected: "sparkles" }} />
        <Label>Tarot</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="account">
        <Icon sf={{ default: "person.circle", selected: "person.circle.fill" }} />
        <Label>Account</Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

function ClassicTabLayout() {
  const { isPremium } = usePremium();
  const { isAdvanced } = useAdvanced();
  const isIOS = Platform.OS === "ios";
  const isWeb = Platform.OS === "web";

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.gold,
        tabBarInactiveTintColor: Colors.mutedText,
        headerShown: false,
        tabBarStyle: {
          position: "absolute",
          backgroundColor: isIOS ? "transparent" : Colors.tabBg,
          borderTopWidth: 1,
          borderTopColor: Colors.separator,
          elevation: 0,
          height: isWeb ? 84 : undefined,
        },
        tabBarBackground: () =>
          isIOS ? (
            <BlurView
              intensity={80}
              tint="dark"
              style={StyleSheet.absoluteFill}
            />
          ) : isWeb ? (
            <View
              style={[StyleSheet.absoluteFill, { backgroundColor: Colors.tabBg }]}
            />
          ) : null,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "A&S Cards",
          tabBarIcon: ({ color }) => (
            <TabIcon locked={false}>
              {isIOS ? (
                <SymbolView name="rectangle.on.rectangle" tintColor={color} size={22} />
              ) : (
                <Feather name="layers" size={22} color={color} />
              )}
            </TabIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="spread"
        options={{
          title: "A&S Reading",
          tabBarIcon: ({ color }) => (
            <TabIcon locked={!isPremium}>
              {isIOS ? (
                <SymbolView name="shuffle" tintColor={color} size={22} />
              ) : (
                <Feather name="shuffle" size={22} color={color} />
              )}
            </TabIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="notes"
        options={{
          title: "Client Notes",
          tabBarIcon: ({ color }) => (
            <TabIcon locked={!isPremium}>
              {isIOS ? (
                <SymbolView name="note.text" tintColor={color} size={22} />
              ) : (
                <Feather name="edit-3" size={22} color={color} />
              )}
            </TabIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="guide"
        options={{
          title: "A&S Guide",
          tabBarIcon: ({ color }) => (
            <TabIcon locked={false}>
              {isIOS ? (
                <SymbolView name="book" tintColor={color} size={22} />
              ) : (
                <Feather name="book-open" size={22} color={color} />
              )}
            </TabIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="tarot"
        options={{
          title: "Tarot",
          tabBarIcon: ({ color }) => (
            <TabIcon locked={!isAdvanced}>
              {isIOS ? (
                <SymbolView name="sparkles" tintColor={color} size={22} />
              ) : (
                <Feather name="star" size={22} color={color} />
              )}
            </TabIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: "Account",
          tabBarIcon: ({ color }) => (
            <TabIcon locked={false}>
              {isIOS ? (
                <SymbolView name="person.circle" tintColor={color} size={22} />
              ) : (
                <Feather name="user" size={22} color={color} />
              )}
            </TabIcon>
          ),
        }}
      />
    </Tabs>
  );
}

export default function TabLayout() {
  if (isLiquidGlassAvailable()) {
    return <NativeTabLayout />;
  }
  return <ClassicTabLayout />;
}

const styles = StyleSheet.create({
  tabIconWrapper: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  lockBadge: {
    position: "absolute",
    top: -4,
    right: -8,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.deepIndigo,
    borderWidth: 1,
    borderColor: Colors.gold + "60",
    alignItems: "center",
    justifyContent: "center",
  },
});
