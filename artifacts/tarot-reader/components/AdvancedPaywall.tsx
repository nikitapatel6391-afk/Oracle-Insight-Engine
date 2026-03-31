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
import { useAdvanced } from "@/contexts/AdvancedContext";

const FEATURES = [
  { label: "Yes & No one-card readings", included: true },
  { label: "Past · Present · Future spread", included: true },
  { label: "Relationship 6-card spread", included: true },
  { label: "Celtic Cross 10-card deep dive", included: true },
  { label: "Full 78-card traditional tarot library", included: true },
  { label: "Upright & reversed interpretations", included: true },
  { label: "Connected narrative story reading", included: true },
  { label: "Export client PDF reports", included: true },
];

interface Props {
  featureName?: string;
  featureDescription?: string;
  onUnlocked?: () => void;
}

export function AdvancedPaywall({ featureName = "Traditional Tarot", featureDescription, onUnlocked }: Props) {
  const insets = useSafeAreaInsets();
  const { unlock } = useAdvanced();
  const [loading, setLoading] = useState(false);
  const [activated, setActivated] = useState(false);

  const topPadding = Platform.OS === "web" ? 67 : 0;
  const bottomPadding = Platform.OS === "web" ? 84 : insets.bottom + 80;

  const handleUnlock = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    await unlock();
    setActivated(true);
    setLoading(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setTimeout(() => {
      onUnlocked?.();
    }, 600);
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: topPadding }]}
      contentContainerStyle={[styles.content, { paddingBottom: bottomPadding }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.iconRing}>
          <View style={styles.iconInner}>
            <Text style={styles.iconStar}>✦</Text>
          </View>
        </View>
        <View style={styles.badgeRow}>
          <View style={styles.advancedBadge}>
            <Text style={styles.advancedBadgeText}>ADVANCED</Text>
          </View>
        </View>
        <Text style={styles.title}>{featureName}</Text>
        <Text style={styles.subtitle}>
          {featureDescription ?? "The complete traditional tarot toolkit for professional practitioners."}
        </Text>
      </View>

      {/* Features */}
      <View style={styles.featureCard}>
        <Text style={styles.featureCardTitle}>What's included</Text>
        {FEATURES.map((f, i) => (
          <View key={i} style={styles.featureRow}>
            <View style={[styles.checkCircle, f.included && styles.checkCircleOn]}>
              <Feather name={f.included ? "check" : "x"} size={11} color={f.included ? Colors.deepIndigo : Colors.mutedText} />
            </View>
            <Text style={[styles.featureText, !f.included && styles.featureTextOff]}>{f.label}</Text>
          </View>
        ))}
      </View>

      {/* Price */}
      <View style={styles.priceRow}>
        <Text style={styles.price}>Advanced Tier</Text>
        <Text style={styles.priceNote}>Includes all Premium features</Text>
      </View>

      {/* CTA */}
      <TouchableOpacity
        style={[styles.cta, activated && styles.ctaActivated]}
        onPress={handleUnlock}
        disabled={loading || activated}
        activeOpacity={0.85}
      >
        {loading ? (
          <ActivityIndicator color={Colors.deepIndigo} />
        ) : activated ? (
          <View style={styles.ctaInner}>
            <Feather name="check-circle" size={20} color={Colors.deepIndigo} />
            <Text style={styles.ctaText}>Advanced Unlocked</Text>
          </View>
        ) : (
          <Text style={styles.ctaText}>Unlock Advanced</Text>
        )}
      </TouchableOpacity>

      <Text style={styles.footnote}>
        For demo purposes this unlocks instantly. In production, this would connect to your payment provider.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepIndigo },
  content: { padding: 24, gap: 20 },

  header: { alignItems: "center", gap: 12, paddingTop: 20, paddingBottom: 8 },
  iconRing: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 1.5,
    borderColor: "#9b59b6" + "60",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1a0d35",
  },
  iconInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#2d1060",
    alignItems: "center",
    justifyContent: "center",
  },
  iconStar: { fontSize: 28, color: "#c39bd3" },

  badgeRow: { flexDirection: "row", gap: 8 },
  advancedBadge: {
    backgroundColor: "#6c3483",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  advancedBadgeText: { fontSize: 11, fontWeight: "700", color: "#e8daef", letterSpacing: 1.5 },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: Colors.white,
    textAlign: "center",
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  subtitle: { fontSize: 14, color: Colors.mutedText, textAlign: "center", lineHeight: 22, paddingHorizontal: 16 },

  featureCard: {
    backgroundColor: Colors.cardBg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#6c3483" + "50",
    padding: 20,
    gap: 12,
  },
  featureCardTitle: { fontSize: 12, fontWeight: "700", letterSpacing: 1.5, color: "#c39bd3", textTransform: "uppercase", marginBottom: 4 },
  featureRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  checkCircle: {
    width: 20, height: 20, borderRadius: 10,
    backgroundColor: Colors.separator,
    alignItems: "center", justifyContent: "center",
  },
  checkCircleOn: { backgroundColor: "#c39bd3" },
  featureText: { fontSize: 14, color: Colors.offWhite, flex: 1 },
  featureTextOff: { color: Colors.mutedText },

  priceRow: { alignItems: "center", gap: 4 },
  price: { fontSize: 20, fontWeight: "700", color: "#c39bd3" },
  priceNote: { fontSize: 13, color: Colors.mutedText },

  cta: {
    backgroundColor: "#9b59b6",
    borderRadius: 16,
    paddingVertical: 17,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#9b59b6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  ctaActivated: { backgroundColor: "#c39bd3" },
  ctaInner: { flexDirection: "row", alignItems: "center", gap: 8 },
  ctaText: { fontSize: 17, fontWeight: "700", color: Colors.deepIndigo },

  footnote: { fontSize: 11, color: Colors.mutedText, textAlign: "center", lineHeight: 18 },
});
