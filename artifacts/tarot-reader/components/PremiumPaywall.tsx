import React, { useState } from "react";
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Colors from "@/constants/colors";
import { usePremium } from "@/contexts/PremiumContext";

const FEATURES_FREE = [
  { label: "Full 100-card reference library", included: true },
  { label: "Search & filter by category", included: true },
  { label: "Complete card meanings & keywords", included: true },
  { label: "Guidebook quick reference", included: true },
  { label: "Manual card spread readings", included: false },
  { label: "Full reading narrative generation", included: false },
  { label: "Session notes with client records", included: false },
  { label: "Upright & reversed meanings in readings", included: false },
];

interface Props {
  featureName: string;
  featureDescription: string;
  onUnlocked?: () => void;
}

export function PremiumPaywall({ featureName, featureDescription, onUnlocked }: Props) {
  const insets = useSafeAreaInsets();
  const { unlock } = usePremium();
  const [loading, setLoading] = useState(false);
  const [activated, setActivated] = useState(false);

  const topPadding = Platform.OS === "web" ? 67 : 0;
  const bottomPadding = Platform.OS === "web" ? 84 : 0;

  const handleUnlock = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    await unlock();
    setLoading(false);
    setActivated(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setTimeout(() => onUnlocked?.(), 400);
  };

  return (
    <View style={[styles.container, { paddingTop: topPadding }]}>
      <View style={[styles.topBar, { paddingTop: Platform.OS === "web" ? 0 : insets.top + 12 }]}>
        <Text style={styles.title}>Premium</Text>
        <Text style={styles.subtitle}>Unlock the full practitioner experience</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingBottom: bottomPadding + 20 }]}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Text style={styles.heroIconText}>☽ ◈ ☾</Text>
          </View>
          <Text style={styles.heroTitle}>Unlock {featureName}</Text>
          <Text style={styles.heroDesc}>{featureDescription}</Text>
        </View>

        {/* Feature list */}
        <View style={styles.featureCard}>
          <Text style={styles.featureCardTitle}>What's included</Text>
          {FEATURES_FREE.map((f, i) => (
            <View key={i} style={styles.featureRow}>
              <View style={[styles.featureIcon, f.included ? styles.featureIconFree : styles.featureIconPremium]}>
                <Feather
                  name={f.included ? "check" : "lock"}
                  size={12}
                  color={f.included ? Colors.archetypeTeal : Colors.gold}
                />
              </View>
              <Text style={[styles.featureLabel, !f.included && styles.featureLabelPremium]}>
                {f.label}
              </Text>
              {!f.included && (
                <View style={styles.premiumBadge}>
                  <Text style={styles.premiumBadgeText}>PRO</Text>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Pricing */}
        <View style={styles.pricingCard}>
          <View style={styles.pricingRow}>
            <View>
              <Text style={styles.pricingTitle}>Practitioner Premium</Text>
              <Text style={styles.pricingSubtitle}>Everything for your client sessions</Text>
            </View>
            <View style={styles.pricingAmount}>
              <Text style={styles.pricingCurrency}>$</Text>
              <Text style={styles.pricingNumber}>9</Text>
              <Text style={styles.pricingPeriod}>/mo</Text>
            </View>
          </View>
        </View>

        {/* CTA */}
        <TouchableOpacity
          style={[styles.unlockBtn, activated && styles.unlockBtnActivated]}
          onPress={handleUnlock}
          disabled={loading || activated}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color={Colors.deepIndigo} />
          ) : activated ? (
            <>
              <Feather name="check-circle" size={20} color={Colors.deepIndigo} />
              <Text style={styles.unlockBtnText}>Premium Activated!</Text>
            </>
          ) : (
            <>
              <Feather name="unlock" size={20} color={Colors.deepIndigo} />
              <Text style={styles.unlockBtnText}>Unlock Premium Access</Text>
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.restoreBtn} onPress={handleUnlock} disabled={loading}>
          <Text style={styles.restoreBtnText}>Restore purchase</Text>
        </TouchableOpacity>

        <Text style={styles.legalText}>
          Subscription renews automatically. Cancel anytime in your account settings.
          Payment is charged to your account upon confirmation.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepIndigo },
  topBar: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  subtitle: { fontSize: 12, color: Colors.mutedText, marginTop: 2 },
  scroll: { padding: 20, gap: 16 },

  hero: {
    alignItems: "center",
    paddingVertical: 24,
    gap: 12,
  },
  heroIcon: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: Colors.gold + "15",
    borderWidth: 1,
    borderColor: Colors.gold + "40",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  heroIconText: {
    fontSize: 22,
    color: Colors.gold,
    letterSpacing: 3,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.white,
    textAlign: "center",
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  heroDesc: {
    fontSize: 15,
    color: Colors.mutedText,
    textAlign: "center",
    lineHeight: 23,
    paddingHorizontal: 16,
  },

  featureCard: {
    backgroundColor: Colors.cardBg,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    gap: 12,
  },
  featureCardTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.mutedText,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  featureIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  featureIconFree: {
    backgroundColor: Colors.archetypeTeal + "20",
  },
  featureIconPremium: {
    backgroundColor: Colors.gold + "20",
  },
  featureLabel: {
    flex: 1,
    fontSize: 14,
    color: Colors.mutedText,
  },
  featureLabelPremium: {
    color: Colors.offWhite,
    fontWeight: "500",
  },
  premiumBadge: {
    backgroundColor: Colors.gold + "20",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  premiumBadgeText: {
    fontSize: 9,
    fontWeight: "800",
    color: Colors.gold,
    letterSpacing: 0.5,
  },

  pricingCard: {
    backgroundColor: Colors.gold + "12",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.gold + "35",
  },
  pricingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  pricingTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.white,
  },
  pricingSubtitle: {
    fontSize: 13,
    color: Colors.mutedText,
    marginTop: 3,
  },
  pricingAmount: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 1,
  },
  pricingCurrency: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.gold,
    marginTop: 4,
  },
  pricingNumber: {
    fontSize: 36,
    fontWeight: "800",
    color: Colors.gold,
    lineHeight: 42,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  pricingPeriod: {
    fontSize: 14,
    color: Colors.mutedText,
    alignSelf: "flex-end",
    marginBottom: 4,
  },

  unlockBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: Colors.gold,
    borderRadius: 16,
    paddingVertical: 18,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  unlockBtnActivated: {
    backgroundColor: Colors.archetypeTeal,
    shadowColor: Colors.archetypeTeal,
  },
  unlockBtnText: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.deepIndigo,
  },

  restoreBtn: {
    alignItems: "center",
    paddingVertical: 12,
  },
  restoreBtnText: {
    fontSize: 14,
    color: Colors.mutedText,
    textDecorationLine: "underline",
  },

  legalText: {
    fontSize: 11,
    color: Colors.mutedText + "90",
    textAlign: "center",
    lineHeight: 17,
    paddingHorizontal: 8,
  },
});
