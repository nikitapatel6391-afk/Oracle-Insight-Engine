import React, { useState, useCallback } from "react";
import {
  Alert,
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
import { useUser } from "@/contexts/UserContext";

const ROLES = [
  { key: "professional", label: "Professional Reader", icon: "star" as const },
  { key: "therapist", label: "Therapist / Coach", icon: "heart" as const },
  { key: "student", label: "Student / Learning", icon: "book" as const },
  { key: "personal", label: "Personal Practice", icon: "user" as const },
];

const EXPERIENCE_LEVELS = [
  { key: "beginner", label: "Beginner", sub: "0–1 yrs" },
  { key: "intermediate", label: "Intermediate", sub: "1–5 yrs" },
  { key: "advanced", label: "Advanced", sub: "5–10 yrs" },
  { key: "expert", label: "Expert", sub: "10+ yrs" },
];

function formatJoinDate(ts: number): string {
  return new Date(ts).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function AccountScreen() {
  const insets = useSafeAreaInsets();
  const { user, updateProfile, resetProfile } = useUser();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [role, setRole] = useState(user?.role ?? "");
  const [experience, setExperience] = useState(user?.experience ?? "");
  const [saving, setSaving] = useState(false);

  const topPad = Platform.OS === "web" ? 67 : insets.top + 16;
  const bottomPad = Platform.OS === "web" ? 100 : insets.bottom + 80;

  const startEditing = () => {
    setName(user?.name ?? "");
    setEmail(user?.email ?? "");
    setRole(user?.role ?? "");
    setExperience(user?.experience ?? "");
    setEditing(true);
  };

  const cancelEditing = () => {
    setEditing(false);
  };

  const handleSave = useCallback(async () => {
    if (!name.trim()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSaving(true);
    await updateProfile({ name: name.trim(), email: email.trim(), role, experience });
    setSaving(false);
    setEditing(false);
  }, [name, email, role, experience, updateProfile]);

  const handleResetAccount = () => {
    if (Platform.OS === "web") {
      const confirmed = window.confirm(
        "Reset your account? This will clear your profile and show the account setup screen again. Your reading notes will be preserved."
      );
      if (confirmed) doReset();
    } else {
      Alert.alert(
        "Reset Account",
        "This will clear your profile and show the account setup screen again. Your reading notes will be preserved.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Reset", style: "destructive", onPress: doReset },
        ]
      );
    }
  };

  const doReset = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    await resetProfile();
  };

  const canSave = name.trim().length > 0;

  const roleLabel = ROLES.find((r) => r.key === (editing ? role : user?.role))?.label;
  const expLabel = EXPERIENCE_LEVELS.find((e) => e.key === (editing ? experience : user?.experience))?.label;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingTop: topPad, paddingBottom: bottomPad }]}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <Text style={styles.screenTitle}>Account</Text>
          {!editing && (
            <TouchableOpacity style={styles.editBtn} onPress={startEditing} activeOpacity={0.8}>
              <Feather name="edit-2" size={14} color={Colors.gold} />
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Avatar / Identity card */}
        <View style={styles.identityCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarInitial}>
              {(user?.name ?? "P")[0].toUpperCase()}
            </Text>
          </View>
          <View style={styles.identityInfo}>
            {editing ? (
              <View style={styles.nameInputWrapper}>
                <TextInput
                  style={styles.nameInput}
                  value={name}
                  onChangeText={setName}
                  placeholder="Your name"
                  placeholderTextColor={Colors.mutedText}
                  autoCapitalize="words"
                  autoFocus
                />
              </View>
            ) : (
              <Text style={styles.identityName}>{user?.name ?? "Practitioner"}</Text>
            )}
            {editing ? (
              <View style={styles.emailInputWrapper}>
                <Feather name="mail" size={13} color={Colors.mutedText} />
                <TextInput
                  style={styles.emailInput}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Email address"
                  placeholderTextColor={Colors.mutedText}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            ) : (
              <Text style={styles.identityEmail}>
                {user?.email ? user.email : "No email set"}
              </Text>
            )}
          </View>
        </View>

        {/* Joined date */}
        {user?.joinedAt && (
          <View style={styles.joinedRow}>
            <Feather name="calendar" size={13} color={Colors.mutedText} />
            <Text style={styles.joinedText}>
              Member since {formatJoinDate(user.joinedAt)}
            </Text>
          </View>
        )}

        {/* Practice section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Practice Profile</Text>

          <View style={styles.practiceField}>
            <Text style={styles.practiceFieldLabel}>I use tarot as a...</Text>
            {editing ? (
              <View style={styles.chipGrid}>
                {ROLES.map((r) => (
                  <TouchableOpacity
                    key={r.key}
                    style={[styles.roleChip, role === r.key && styles.roleChipActive]}
                    onPress={() => { Haptics.selectionAsync(); setRole(r.key); }}
                    activeOpacity={0.8}
                  >
                    <Feather
                      name={r.icon}
                      size={14}
                      color={role === r.key ? Colors.deepIndigo : Colors.mutedText}
                    />
                    <Text style={[styles.roleChipText, role === r.key && styles.roleChipTextActive]}>
                      {r.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              <View style={styles.valueRow}>
                <Feather
                  name={ROLES.find((r) => r.key === user?.role)?.icon ?? "user"}
                  size={15}
                  color={Colors.gold}
                />
                <Text style={styles.practiceValue}>
                  {roleLabel ?? "Not set"}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.practiceField}>
            <Text style={styles.practiceFieldLabel}>Experience level</Text>
            {editing ? (
              <View style={styles.expRow}>
                {EXPERIENCE_LEVELS.map((e) => (
                  <TouchableOpacity
                    key={e.key}
                    style={[styles.expChip, experience === e.key && styles.expChipActive]}
                    onPress={() => { Haptics.selectionAsync(); setExperience(e.key); }}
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
            ) : (
              <View style={styles.valueRow}>
                <Feather name="bar-chart-2" size={15} color={Colors.archetypeTeal} />
                <Text style={styles.practiceValue}>
                  {expLabel ?? "Not set"}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Save / cancel buttons when editing */}
        {editing && (
          <View style={styles.editActions}>
            <TouchableOpacity
              style={[styles.saveBtn, !canSave && styles.saveBtnDisabled]}
              onPress={handleSave}
              disabled={!canSave || saving}
              activeOpacity={0.85}
            >
              {saving ? (
                <Text style={styles.saveBtnText}>Saving...</Text>
              ) : (
                <>
                  <Feather name="check" size={17} color={Colors.deepIndigo} />
                  <Text style={styles.saveBtnText}>Save Changes</Text>
                </>
              )}
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelBtn} onPress={cancelEditing}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Danger zone */}
        {!editing && (
          <View style={styles.dangerSection}>
            <TouchableOpacity style={styles.resetBtn} onPress={handleResetAccount} activeOpacity={0.8}>
              <Feather name="refresh-cw" size={15} color={Colors.accentPink} />
              <Text style={styles.resetBtnText}>Reset Account</Text>
            </TouchableOpacity>
            <Text style={styles.resetHint}>
              Clears your profile and restarts account setup. Your notes are preserved.
            </Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepIndigo },
  scroll: { paddingHorizontal: 20, gap: 20 },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  editBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: Colors.gold + "15",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.gold + "40",
  },
  editBtnText: { fontSize: 13, fontWeight: "600", color: Colors.gold },

  identityCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    backgroundColor: Colors.cardBg,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.gold + "20",
    borderWidth: 2,
    borderColor: Colors.gold + "50",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  avatarInitial: {
    fontSize: 26,
    fontWeight: "700",
    color: Colors.gold,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  identityInfo: { flex: 1, gap: 5 },
  identityName: { fontSize: 20, fontWeight: "700", color: Colors.white },
  identityEmail: { fontSize: 14, color: Colors.mutedText },

  nameInputWrapper: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.gold + "60",
    paddingBottom: 4,
  },
  nameInput: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.white,
    padding: 0,
  },
  emailInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.cardBorder,
    paddingBottom: 4,
  },
  emailInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.offWhite,
    padding: 0,
  },

  joinedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 4,
  },
  joinedText: { fontSize: 13, color: Colors.mutedText },

  section: {
    backgroundColor: Colors.cardBg,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    gap: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.mutedText,
    letterSpacing: 1,
    textTransform: "uppercase",
  },

  practiceField: { gap: 10 },
  practiceFieldLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.offWhite,
  },
  valueRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  practiceValue: {
    fontSize: 15,
    color: Colors.white,
    fontWeight: "500",
  },

  chipGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  roleChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.deepIndigo,
    minWidth: "46%",
    flex: 1,
  },
  roleChipActive: { backgroundColor: Colors.gold, borderColor: Colors.gold },
  roleChipText: { fontSize: 12, fontWeight: "600", color: Colors.mutedText, flex: 1 },
  roleChipTextActive: { color: Colors.deepIndigo },

  expRow: { flexDirection: "row", gap: 6 },
  expChip: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.deepIndigo,
    gap: 3,
  },
  expChipActive: {
    backgroundColor: Colors.shadowPurple + "25",
    borderColor: Colors.shadowPurple,
  },
  expChipLabel: { fontSize: 11, fontWeight: "700", color: Colors.mutedText, textAlign: "center" },
  expChipLabelActive: { color: Colors.offWhite },
  expChipSub: { fontSize: 10, color: Colors.mutedText + "80", textAlign: "center" },
  expChipSubActive: { color: Colors.mutedText },

  editActions: { gap: 10 },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: Colors.gold,
    borderRadius: 16,
    paddingVertical: 16,
  },
  saveBtnDisabled: { backgroundColor: Colors.cardBorder },
  saveBtnText: { fontSize: 16, fontWeight: "700", color: Colors.deepIndigo },
  cancelBtn: { alignItems: "center", paddingVertical: 10 },
  cancelBtnText: { fontSize: 14, color: Colors.mutedText },

  dangerSection: {
    gap: 8,
    alignItems: "center",
    paddingTop: 10,
  },
  resetBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.accentPink + "40",
    backgroundColor: Colors.accentPink + "10",
  },
  resetBtnText: { fontSize: 14, fontWeight: "600", color: Colors.accentPink },
  resetHint: {
    fontSize: 12,
    color: Colors.mutedText,
    textAlign: "center",
    paddingHorizontal: 20,
    lineHeight: 18,
  },
});
