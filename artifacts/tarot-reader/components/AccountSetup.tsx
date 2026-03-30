import React, { useState, useRef } from "react";
import {
  Animated,
  Easing,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Colors from "@/constants/colors";
import { UserProfile, useUser } from "@/contexts/UserContext";

const ROLES = [
  { key: "professional", label: "Professional Reader", icon: "star" },
  { key: "therapist", label: "Therapist / Coach", icon: "heart" },
  { key: "student", label: "Student / Learning", icon: "book" },
  { key: "personal", label: "Personal Practice", icon: "user" },
];

const EXPERIENCE_LEVELS = [
  { key: "beginner", label: "Beginner", sub: "0–1 years" },
  { key: "intermediate", label: "Intermediate", sub: "1–5 years" },
  { key: "advanced", label: "Advanced", sub: "5–10 years" },
  { key: "expert", label: "Expert", sub: "10+ years" },
];

interface Props {
  onComplete: () => void;
}

export function AccountSetup({ onComplete }: Props) {
  const insets = useSafeAreaInsets();
  const { saveProfile } = useUser();
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const [saving, setSaving] = useState(false);
  const slideX = useRef(new Animated.Value(0)).current;

  const topPad = Platform.OS === "web" ? 67 : insets.top + 16;
  const bottomPad = Platform.OS === "web" ? 84 : insets.bottom + 16;

  const goToStep2 = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Animated.sequence([
      Animated.timing(slideX, { toValue: -30, duration: 180, easing: Easing.in(Easing.ease), useNativeDriver: true }),
      Animated.timing(slideX, { toValue: 30, duration: 0, useNativeDriver: true }),
      Animated.timing(slideX, { toValue: 0, duration: 220, easing: Easing.out(Easing.ease), useNativeDriver: true }),
    ]).start();
    setStep(2);
  };

  const handleFinish = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setSaving(true);
    const profile: UserProfile = {
      name: name.trim() || "Practitioner",
      email: email.trim(),
      role,
      experience,
      joinedAt: Date.now(),
    };
    await saveProfile(profile);
    setSaving(false);
    onComplete();
  };

  const canNext = name.trim().length > 0;
  const canFinish = role.length > 0 && experience.length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad }]}>
        <View style={styles.logoRow}>
          <View style={styles.logoBox}>
            <Text style={styles.logoText}>☽ ◈ ☾</Text>
          </View>
          <View>
            <Text style={styles.logoTitle}>Arcana</Text>
            <Text style={styles.logoSub}>TAROT PRACTITIONER</Text>
          </View>
        </View>

        {/* Step indicator */}
        <View style={styles.stepRow}>
          <View style={[styles.stepDot, step >= 1 && styles.stepDotActive]} />
          <View style={[styles.stepLine, step >= 2 && styles.stepLineActive]} />
          <View style={[styles.stepDot, step >= 2 && styles.stepDotActive]} />
        </View>
        <Text style={styles.stepLabel}>
          {step === 1 ? "Create your account" : "Tell us about your practice"}
        </Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: bottomPad + 16 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ transform: [{ translateX: slideX }] }}>
          {step === 1 ? (
            <Step1
              name={name}
              email={email}
              onNameChange={setName}
              onEmailChange={setEmail}
              onNext={goToStep2}
              canNext={canNext}
            />
          ) : (
            <Step2
              role={role}
              experience={experience}
              onRoleChange={setRole}
              onExperienceChange={setExperience}
              onBack={() => setStep(1)}
              onFinish={handleFinish}
              canFinish={canFinish}
              saving={saving}
            />
          )}
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Step1({
  name, email, onNameChange, onEmailChange, onNext, canNext,
}: {
  name: string; email: string;
  onNameChange: (v: string) => void; onEmailChange: (v: string) => void;
  onNext: () => void; canNext: boolean;
}) {
  return (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Welcome, Practitioner</Text>
      <Text style={styles.stepDesc}>
        Set up your account to get started with your readings and session notes.
      </Text>

      <View style={styles.fieldGroup}>
        <Text style={styles.fieldLabel}>Your Name</Text>
        <View style={styles.inputWrapper}>
          <Feather name="user" size={17} color={Colors.mutedText} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={onNameChange}
            placeholder="Full name..."
            placeholderTextColor={Colors.mutedText}
            autoCapitalize="words"
            returnKeyType="next"
          />
        </View>
      </View>

      <View style={styles.fieldGroup}>
        <Text style={styles.fieldLabel}>Email Address</Text>
        <View style={styles.inputWrapper}>
          <Feather name="mail" size={17} color={Colors.mutedText} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={onEmailChange}
            placeholder="you@example.com"
            placeholderTextColor={Colors.mutedText}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="done"
          />
        </View>
        <Text style={styles.fieldHint}>Used for account recovery and updates only.</Text>
      </View>

      <TouchableOpacity
        style={[styles.primaryBtn, !canNext && styles.primaryBtnDisabled]}
        onPress={onNext}
        disabled={!canNext}
        activeOpacity={0.85}
      >
        <Text style={styles.primaryBtnText}>Continue</Text>
        <Feather name="arrow-right" size={18} color={Colors.deepIndigo} />
      </TouchableOpacity>
    </View>
  );
}

function Step2({
  role, experience, onRoleChange, onExperienceChange,
  onBack, onFinish, canFinish, saving,
}: {
  role: string; experience: string;
  onRoleChange: (v: string) => void; onExperienceChange: (v: string) => void;
  onBack: () => void; onFinish: () => void;
  canFinish: boolean; saving: boolean;
}) {
  return (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Your Practice</Text>
      <Text style={styles.stepDesc}>
        This helps us tailor your experience. You can update these anytime.
      </Text>

      <View style={styles.fieldGroup}>
        <Text style={styles.fieldLabel}>I use tarot as a...</Text>
        <View style={styles.chipGrid}>
          {ROLES.map((r) => (
            <TouchableOpacity
              key={r.key}
              style={[styles.roleChip, role === r.key && styles.roleChipActive]}
              onPress={() => { Haptics.selectionAsync(); onRoleChange(r.key); }}
              activeOpacity={0.8}
            >
              <Feather
                name={r.icon as any}
                size={16}
                color={role === r.key ? Colors.deepIndigo : Colors.mutedText}
              />
              <Text style={[styles.roleChipText, role === r.key && styles.roleChipTextActive]}>
                {r.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.fieldGroup}>
        <Text style={styles.fieldLabel}>Experience level</Text>
        <View style={styles.expRow}>
          {EXPERIENCE_LEVELS.map((e) => (
            <TouchableOpacity
              key={e.key}
              style={[styles.expChip, experience === e.key && styles.expChipActive]}
              onPress={() => { Haptics.selectionAsync(); onExperienceChange(e.key); }}
              activeOpacity={0.8}
            >
              <Text style={[styles.expChipLabel, experience === e.key && styles.expChipLabelActive]}>
                {e.label}
              </Text>
              <Text style={[styles.expChipSub, experience === e.key && styles.expChipSubActive]}>
                {e.sub}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity
        style={[styles.primaryBtn, (!canFinish || saving) && styles.primaryBtnDisabled]}
        onPress={onFinish}
        disabled={!canFinish || saving}
        activeOpacity={0.85}
      >
        {saving ? (
          <Text style={styles.primaryBtnText}>Setting up...</Text>
        ) : (
          <>
            <Text style={styles.primaryBtnText}>Begin Your Journey</Text>
            <Feather name="check" size={18} color={Colors.deepIndigo} />
          </>
        )}
      </TouchableOpacity>

      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Feather name="arrow-left" size={15} color={Colors.mutedText} />
        <Text style={styles.backBtnText}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.deepIndigo,
    zIndex: 999,
  },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
    gap: 16,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  logoBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: Colors.gold + "15",
    borderWidth: 1,
    borderColor: Colors.gold + "40",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: { fontSize: 14, color: Colors.gold, letterSpacing: 2 },
  logoTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  logoSub: {
    fontSize: 9,
    fontWeight: "700",
    color: Colors.gold,
    letterSpacing: 2.5,
    marginTop: 1,
  },
  stepRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 0,
  },
  stepDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.separator,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  stepDotActive: {
    backgroundColor: Colors.gold,
    borderColor: Colors.gold,
  },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: Colors.separator,
    marginHorizontal: 6,
  },
  stepLineActive: {
    backgroundColor: Colors.gold,
  },
  stepLabel: {
    fontSize: 13,
    color: Colors.mutedText,
    marginTop: -4,
  },
  scroll: { flex: 1 },
  scrollContent: { padding: 24 },
  stepContent: { gap: 24 },
  stepTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  stepDesc: {
    fontSize: 15,
    color: Colors.mutedText,
    lineHeight: 24,
    marginTop: -12,
  },
  fieldGroup: { gap: 8 },
  fieldLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.mutedText,
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.cardBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 14,
    gap: 10,
  },
  inputIcon: { flexShrink: 0 },
  input: {
    flex: 1,
    height: 52,
    fontSize: 16,
    color: Colors.white,
  },
  fieldHint: {
    fontSize: 12,
    color: Colors.mutedText + "90",
    marginTop: -2,
  },
  chipGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  roleChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.cardBg,
    minWidth: "46%",
    flex: 1,
  },
  roleChipActive: {
    backgroundColor: Colors.gold,
    borderColor: Colors.gold,
  },
  roleChipText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.mutedText,
    flex: 1,
  },
  roleChipTextActive: {
    color: Colors.deepIndigo,
  },
  expRow: {
    flexDirection: "row",
    gap: 8,
  },
  expChip: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.cardBg,
    gap: 3,
  },
  expChipActive: {
    backgroundColor: Colors.shadowPurple + "25",
    borderColor: Colors.shadowPurple,
  },
  expChipLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: Colors.mutedText,
    textAlign: "center",
  },
  expChipLabelActive: { color: Colors.offWhite },
  expChipSub: {
    fontSize: 10,
    color: Colors.mutedText + "80",
    textAlign: "center",
  },
  expChipSubActive: { color: Colors.mutedText },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: Colors.gold,
    borderRadius: 16,
    paddingVertical: 18,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  primaryBtnDisabled: {
    backgroundColor: Colors.cardBorder,
    shadowOpacity: 0,
    elevation: 0,
  },
  primaryBtnText: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.deepIndigo,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 10,
  },
  backBtnText: {
    fontSize: 14,
    color: Colors.mutedText,
  },
});
