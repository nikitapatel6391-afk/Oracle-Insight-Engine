import React, { useState } from "react";
import { saveReport } from "@/utils/reportsStorage";
import {
  ActivityIndicator,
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
import { Feather } from "@expo/vector-icons";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import Colors from "@/constants/colors";
import { generateClientReportHTML } from "@/utils/reportGenerator";

interface CardReading {
  position: string;
  card: {
    name: string;
    category: "shadow" | "archetype" | "transformation";
    upright: string;
    reversed: string;
    advice: string;
    keywords: string[];
    number: string;
    id: string;
    description: string;
  };
  isReversed: boolean;
  narrative: string;
}

interface FullReading {
  opening: string;
  cards: CardReading[];
  synthesis: string;
}

interface Props {
  visible: boolean;
  reading: FullReading;
  spreadName: string;
  onClose: () => void;
}

export function ClientReportModal({ visible, reading, spreadName, onClose }: Props) {
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [generating, setGenerating] = useState(false);
  const [done, setDone] = useState(false);

  if (!visible) return null;

  async function handleGenerate() {
    if (!clientName.trim()) {
      Alert.alert("Client name required", "Please enter the client's name to generate the report.");
      return;
    }

    setGenerating(true);
    try {
      const html = generateClientReportHTML(reading, spreadName, clientName.trim(), clientEmail.trim());

      const now = Date.now();
      const reportRecord = {
        id: now.toString() + Math.random().toString(36).slice(2, 7),
        clientName: clientName.trim(),
        clientEmail: clientEmail.trim(),
        spreadName,
        date: new Date(now).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" }),
        createdAt: now,
        html,
      };

      if (Platform.OS === "web") {
        const blob = new Blob([html], { type: "text/html" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${clientName.trim().replace(/\s+/g, "_")}_Shadow_Reading.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        await saveReport(reportRecord);
        setDone(true);
      } else {
        const { uri } = await Print.printToFileAsync({ html, base64: false });
        const canShare = await Sharing.isAvailableAsync();
        if (canShare) {
          await Sharing.shareAsync(uri, {
            mimeType: "application/pdf",
            dialogTitle: `${clientName.trim()} — Shadow Reading Report`,
            UTI: "com.adobe.pdf",
          });
        } else {
          Alert.alert("PDF saved", `Report saved to: ${uri}`);
        }
        await saveReport(reportRecord);
        setDone(true);
      }
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Could not generate the report. Please try again.");
    } finally {
      setGenerating(false);
    }
  }

  function handleClose() {
    setClientName("");
    setClientEmail("");
    setDone(false);
    onClose();
  }

  return (
    <View style={styles.overlay}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.kvContainer}
      >
        <View style={styles.sheet}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerIcon}>
              <Feather name="file-text" size={20} color={Colors.gold} />
            </View>
            <View style={styles.headerText}>
              <Text style={styles.headerTitle}>Client Report</Text>
              <Text style={styles.headerSub}>{spreadName} Reading</Text>
            </View>
            <TouchableOpacity onPress={handleClose} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
              <Feather name="x" size={20} color={Colors.mutedText} />
            </TouchableOpacity>
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.body}
            showsVerticalScrollIndicator={false}
          >
            {done ? (
              <View style={styles.doneState}>
                <View style={styles.doneIcon}>
                  <Feather name="check-circle" size={44} color={Colors.gold} />
                </View>
                <Text style={styles.doneTitle}>Report Generated</Text>
                <Text style={styles.doneText}>
                  {Platform.OS === "web"
                    ? "The HTML report has been downloaded to your device."
                    : "The PDF report is ready to share or save."}
                </Text>
                <TouchableOpacity style={styles.anotherBtn} onPress={() => setDone(false)}>
                  <Text style={styles.anotherBtnText}>Generate Another</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <Text style={styles.description}>
                  Enter the client's details below. A full personalised report will be generated based on the cards in this reading, including card interpretations, journal prompts, and integration guidance.
                </Text>

                <View style={styles.fieldGroup}>
                  <Text style={styles.fieldLabel}>Client Name <Text style={styles.required}>*</Text></Text>
                  <View style={styles.inputWrapper}>
                    <Feather name="user" size={16} color={Colors.mutedText} style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      value={clientName}
                      onChangeText={setClientName}
                      placeholder="e.g. Priya Sharma"
                      placeholderTextColor={Colors.mutedText}
                      autoCapitalize="words"
                      autoCorrect={false}
                      returnKeyType="next"
                    />
                  </View>
                </View>

                <View style={styles.fieldGroup}>
                  <Text style={styles.fieldLabel}>Client Email <Text style={styles.optional}>(optional)</Text></Text>
                  <View style={styles.inputWrapper}>
                    <Feather name="mail" size={16} color={Colors.mutedText} style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      value={clientEmail}
                      onChangeText={setClientEmail}
                      placeholder="e.g. priya@example.com"
                      placeholderTextColor={Colors.mutedText}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                      returnKeyType="done"
                      onSubmitEditing={handleGenerate}
                    />
                  </View>
                </View>

                <View style={styles.reportPreview}>
                  <Feather name="info" size={13} color={Colors.gold} />
                  <Text style={styles.reportPreviewText}>
                    Report includes: card interpretations · journal prompts · lineage map · integration guidance
                  </Text>
                </View>

                <TouchableOpacity
                  style={[styles.generateBtn, generating && styles.generateBtnDisabled]}
                  onPress={handleGenerate}
                  activeOpacity={0.85}
                  disabled={generating}
                >
                  {generating ? (
                    <ActivityIndicator size="small" color={Colors.deepIndigo} />
                  ) : (
                    <Feather name="download" size={18} color={Colors.deepIndigo} />
                  )}
                  <Text style={styles.generateBtnText}>
                    {generating ? "Generating Report…" : "Generate Client Report"}
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
    zIndex: 1000,
  },
  kvContainer: {
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: Colors.deepIndigo,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderColor: Colors.cardBorder,
    maxHeight: "85%",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.gold + "18",
    borderWidth: 1,
    borderColor: Colors.gold + "30",
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: { flex: 1 },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  headerSub: { fontSize: 12, color: Colors.gold, marginTop: 2 },
  body: { padding: 20, gap: 18, paddingBottom: 40 },
  description: {
    fontSize: 14,
    color: Colors.mutedText,
    lineHeight: 22,
  },
  fieldGroup: { gap: 8 },
  fieldLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.offWhite,
    letterSpacing: 0.3,
  },
  required: { color: Colors.gold },
  optional: { color: Colors.mutedText, fontWeight: "400", fontSize: 12 },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.cardBg,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 14,
    gap: 10,
  },
  inputIcon: { flexShrink: 0 },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.white,
    paddingVertical: 14,
  },
  reportPreview: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: Colors.gold + "10",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.gold + "25",
  },
  reportPreviewText: {
    flex: 1,
    fontSize: 13,
    color: Colors.gold,
    lineHeight: 20,
  },
  generateBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: Colors.gold,
    borderRadius: 16,
    paddingVertical: 18,
    marginTop: 4,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  generateBtnDisabled: { opacity: 0.7 },
  generateBtnText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.deepIndigo,
  },
  doneState: { alignItems: "center", gap: 16, paddingVertical: 20 },
  doneIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.gold + "18",
    borderWidth: 1,
    borderColor: Colors.gold + "30",
    alignItems: "center",
    justifyContent: "center",
  },
  doneTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  doneText: {
    fontSize: 15,
    color: Colors.mutedText,
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  anotherBtn: {
    marginTop: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: Colors.cardBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  anotherBtnText: { fontSize: 14, color: Colors.mutedText, fontWeight: "500" },
});
