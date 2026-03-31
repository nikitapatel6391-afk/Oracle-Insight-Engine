import React, { useState, useCallback } from "react";
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Modal,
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
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import Colors from "@/constants/colors";
import { PremiumPaywall } from "@/components/PremiumPaywall";
import { usePremium } from "@/contexts/PremiumContext";
import { loadReports, deleteReport, ClientReport } from "@/utils/reportsStorage";

interface SessionNote {
  id: string;
  clientName: string;
  date: string;
  content: string;
  createdAt: number;
}

const NOTES_KEY = "tarot_session_notes";

async function loadNotes(): Promise<SessionNote[]> {
  try {
    const raw = await AsyncStorage.getItem(NOTES_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as SessionNote[];
  } catch {
    return [];
  }
}

async function saveNotes(notes: SessionNote[]): Promise<void> {
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

function formatDate(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleDateString("en-AU", { month: "short", day: "numeric", year: "numeric" });
}

type Tab = "notes" | "reports";

export default function NotesScreen() {
  const { isPremium } = usePremium();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<Tab>("notes");

  // Notes state
  const [notes, setNotes] = useState<SessionNote[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingNote, setEditingNote] = useState<SessionNote | null>(null);
  const [clientName, setClientName] = useState("");
  const [content, setContent] = useState("");
  const [viewingNote, setViewingNote] = useState<SessionNote | null>(null);

  // Reports state
  const [reports, setReports] = useState<ClientReport[]>([]);
  const [resharingId, setResharingId] = useState<string | null>(null);

  const topPadding = Platform.OS === "web" ? 67 : 0;
  const bottomPadding = Platform.OS === "web" ? 84 : insets.bottom + 60;

  useFocusEffect(
    useCallback(() => {
      if (isPremium) {
        loadNotes().then(setNotes);
        loadReports().then(setReports);
      }
    }, [isPremium])
  );

  if (!isPremium) {
    return (
      <PremiumPaywall
        featureName="Session Notes"
        featureDescription="Keep private, organized notes for each client reading — track card selections, observations, and follow-up insights."
      />
    );
  }

  // ── Notes handlers ──
  const openNewNote = () => {
    setEditingNote(null);
    setClientName("");
    setContent("");
    setShowModal(true);
  };

  const openEditNote = (note: SessionNote) => {
    setEditingNote(note);
    setClientName(note.clientName);
    setContent(note.content);
    setShowModal(true);
  };

  const saveNote = async () => {
    if (!clientName.trim() && !content.trim()) {
      setShowModal(false);
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const now = Date.now();
    let updated: SessionNote[];
    if (editingNote) {
      updated = notes.map((n) =>
        n.id === editingNote.id
          ? { ...n, clientName: clientName.trim() || "Unnamed Client", content: content.trim(), date: formatDate(now) }
          : n
      );
    } else {
      const newNote: SessionNote = {
        id: now.toString() + Math.random().toString(36).substr(2, 5),
        clientName: clientName.trim() || "Unnamed Client",
        date: formatDate(now),
        content: content.trim(),
        createdAt: now,
      };
      updated = [newNote, ...notes];
    }
    setNotes(updated);
    await saveNotes(updated);
    setShowModal(false);
  };

  const deleteNote = (id: string) => {
    Alert.alert("Delete Note", "Are you sure you want to delete this session note?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          const updated = notes.filter((n) => n.id !== id);
          setNotes(updated);
          await saveNotes(updated);
          setViewingNote(null);
        },
      },
    ]);
  };

  // ── Reports handlers ──
  const handleDeleteReport = (id: string) => {
    Alert.alert("Delete Report", "Remove this report from your list? The file is not affected.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          const updated = await deleteReport(id);
          setReports(updated);
        },
      },
    ]);
  };

  const handleReshare = async (report: ClientReport) => {
    setResharingId(report.id);
    try {
      if (Platform.OS === "web") {
        const blob = new Blob([report.html], { type: "text/html" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${report.clientName.replace(/\s+/g, "_")}_Shadow_Reading.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } else {
        const { uri } = await Print.printToFileAsync({ html: report.html, base64: false });
        const canShare = await Sharing.isAvailableAsync();
        if (canShare) {
          await Sharing.shareAsync(uri, {
            mimeType: "application/pdf",
            dialogTitle: `${report.clientName} — Shadow Reading Report`,
            UTI: "com.adobe.pdf",
          });
        } else {
          Alert.alert("PDF ready", `Saved to: ${uri}`);
        }
      }
    } catch (err) {
      Alert.alert("Error", "Could not re-share the report. Please try again.");
    } finally {
      setResharingId(null);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: topPadding }]}>
      {/* Header */}
      <View style={[styles.topBar, { paddingTop: Platform.OS === "web" ? 0 : insets.top + 12 }]}>
        <Text style={styles.title}>Client Notes & Reports</Text>
        <Text style={styles.subtitle}>Session notes & client reports</Text>

        {/* Segment control */}
        <View style={styles.segmentControl}>
          <TouchableOpacity
            style={[styles.segment, activeTab === "notes" && styles.segmentActive]}
            onPress={() => setActiveTab("notes")}
          >
            <Feather name="edit-3" size={13} color={activeTab === "notes" ? Colors.deepIndigo : Colors.mutedText} />
            <Text style={[styles.segmentText, activeTab === "notes" && styles.segmentTextActive]}>
              Session Notes
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.segment, activeTab === "reports" && styles.segmentActive]}
            onPress={() => setActiveTab("reports")}
          >
            <Feather name="file-text" size={13} color={activeTab === "reports" ? Colors.deepIndigo : Colors.mutedText} />
            <Text style={[styles.segmentText, activeTab === "reports" && styles.segmentTextActive]}>
              Client Reports
              {reports.length > 0 && (
                <Text style={[styles.segmentBadge, activeTab === "reports" && styles.segmentBadgeActive]}>
                  {" "}{reports.length}
                </Text>
              )}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ── NOTES TAB ── */}
      {activeTab === "notes" && (
        <>
          {notes.length === 0 ? (
            <View style={styles.emptyState}>
              <View style={styles.emptyIcon}>
                <Feather name="book" size={32} color={Colors.gold + "80"} />
              </View>
              <Text style={styles.emptyTitle}>No session notes yet</Text>
              <Text style={styles.emptyText}>Keep private notes for each client reading</Text>
              <TouchableOpacity style={styles.startButton} onPress={openNewNote}>
                <Text style={styles.startButtonText}>Create First Note</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <FlatList
              data={notes}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.noteItem} onPress={() => setViewingNote(item)} activeOpacity={0.7}>
                  <View style={styles.noteHeader}>
                    <Text style={styles.noteClient}>{item.clientName}</Text>
                    <Text style={styles.noteDate}>{item.date}</Text>
                  </View>
                  <Text style={styles.notePreview} numberOfLines={2}>
                    {item.content || "No content"}
                  </Text>
                </TouchableOpacity>
              )}
              contentContainerStyle={[styles.list, { paddingBottom: bottomPadding + 40 }]}
            />
          )}

          {notes.length > 0 && (
            <TouchableOpacity style={[styles.fab, { bottom: bottomPadding }]} onPress={openNewNote}>
              <Feather name="plus" size={24} color={Colors.deepIndigo} />
            </TouchableOpacity>
          )}
        </>
      )}

      {/* ── REPORTS TAB ── */}
      {activeTab === "reports" && (
        <>
          {reports.length === 0 ? (
            <View style={styles.emptyState}>
              <View style={styles.emptyIcon}>
                <Feather name="file-text" size={32} color={Colors.gold + "80"} />
              </View>
              <Text style={styles.emptyTitle}>No client reports yet</Text>
              <Text style={styles.emptyText}>
                Generate a reading in the Reading tab, then tap "Export Client Report" to create your first report
              </Text>
            </View>
          ) : (
            <FlatList
              data={reports}
              keyExtractor={(item) => item.id}
              contentContainerStyle={[styles.list, { paddingBottom: bottomPadding + 40 }]}
              renderItem={({ item }) => (
                <View style={styles.reportItem}>
                  <View style={styles.reportItemIcon}>
                    <Feather name="file-text" size={18} color={Colors.gold} />
                  </View>
                  <View style={styles.reportItemBody}>
                    <Text style={styles.reportClientName}>{item.clientName}</Text>
                    {item.clientEmail ? (
                      <Text style={styles.reportEmail}>{item.clientEmail}</Text>
                    ) : null}
                    <View style={styles.reportMeta}>
                      <View style={styles.reportSpreadPill}>
                        <Text style={styles.reportSpreadText}>{item.spreadName}</Text>
                      </View>
                      <Text style={styles.reportDate}>{item.date}</Text>
                    </View>
                  </View>
                  <View style={styles.reportItemActions}>
                    <TouchableOpacity
                      style={styles.reportActionBtn}
                      onPress={() => handleReshare(item)}
                      disabled={resharingId === item.id}
                    >
                      <Feather
                        name={resharingId === item.id ? "loader" : "download"}
                        size={15}
                        color={Colors.gold}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.reportActionBtn}
                      onPress={() => handleDeleteReport(item.id)}
                    >
                      <Feather name="trash-2" size={15} color={Colors.accentPink} />
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            />
          )}
        </>
      )}

      {/* ── NOTE EDITOR MODAL ── */}
      <Modal visible={showModal} animationType="slide" presentationStyle="pageSheet">
        <KeyboardAvoidingView
          style={styles.modalContainer}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowModal(false)}>
              <Text style={styles.modalCancel}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>{editingNote ? "Edit Note" : "New Note"}</Text>
            <TouchableOpacity onPress={saveNote}>
              <Text style={styles.modalSave}>Save</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.modalBody}>
            <TextInput
              style={styles.clientInput}
              value={clientName}
              onChangeText={setClientName}
              placeholder="Client name..."
              placeholderTextColor={Colors.mutedText}
              returnKeyType="next"
            />
            <TextInput
              style={styles.contentInput}
              value={content}
              onChangeText={setContent}
              placeholder="Session notes, card meanings, observations..."
              placeholderTextColor={Colors.mutedText}
              multiline
              textAlignVertical="top"
            />
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* ── NOTE VIEWER MODAL ── */}
      <Modal
        visible={!!viewingNote}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setViewingNote(null)}
      >
        {viewingNote && (
          <View style={styles.viewModal}>
            <View style={styles.viewModalHeader}>
              <TouchableOpacity onPress={() => setViewingNote(null)}>
                <Feather name="arrow-left" size={22} color={Colors.offWhite} />
              </TouchableOpacity>
              <View style={styles.viewModalActions}>
                <TouchableOpacity
                  onPress={() => {
                    setViewingNote(null);
                    setTimeout(() => openEditNote(viewingNote), 200);
                  }}
                  style={styles.viewAction}
                >
                  <Feather name="edit-2" size={18} color={Colors.mutedText} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => deleteNote(viewingNote.id)} style={styles.viewAction}>
                  <Feather name="trash-2" size={18} color={Colors.accentPink} />
                </TouchableOpacity>
              </View>
            </View>
            <ScrollView contentContainerStyle={styles.viewContent}>
              <Text style={styles.viewClient}>{viewingNote.clientName}</Text>
              <Text style={styles.viewDate}>{viewingNote.date}</Text>
              <Text style={styles.viewBody}>{viewingNote.content || "No content"}</Text>
            </ScrollView>
          </View>
        )}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepIndigo },
  topBar: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
    gap: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  subtitle: { fontSize: 12, color: Colors.mutedText },

  // Segment control
  segmentControl: {
    flexDirection: "row",
    backgroundColor: Colors.cardBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 3,
    marginTop: 6,
  },
  segment: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 8,
    borderRadius: 10,
  },
  segmentActive: {
    backgroundColor: Colors.gold,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.mutedText,
  },
  segmentTextActive: { color: Colors.deepIndigo },
  segmentBadge: { color: Colors.mutedText, fontWeight: "700" },
  segmentBadgeActive: { color: Colors.deepIndigo },

  // List
  list: { padding: 16, gap: 10 },

  // Notes
  noteItem: {
    backgroundColor: Colors.cardBg,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: 10,
    gap: 6,
  },
  noteHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  noteClient: { fontSize: 16, fontWeight: "600", color: Colors.white },
  noteDate: { fontSize: 12, color: Colors.mutedText },
  notePreview: { fontSize: 13, color: Colors.mutedText, lineHeight: 20 },

  // Reports
  reportItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.cardBg,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: 10,
    gap: 12,
  },
  reportItemIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.gold + "18",
    borderWidth: 1,
    borderColor: Colors.gold + "30",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  reportItemBody: { flex: 1, gap: 4 },
  reportClientName: { fontSize: 16, fontWeight: "600", color: Colors.white },
  reportEmail: { fontSize: 12, color: Colors.mutedText },
  reportMeta: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 2 },
  reportSpreadPill: {
    backgroundColor: Colors.gold + "18",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  reportSpreadText: { fontSize: 11, fontWeight: "600", color: Colors.gold },
  reportDate: { fontSize: 11, color: Colors.mutedText },
  reportItemActions: { flexDirection: "row", gap: 6 },
  reportActionBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: Colors.separator,
    alignItems: "center",
    justifyContent: "center",
  },

  // Empty state
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingBottom: 60,
    paddingHorizontal: 30,
  },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: Colors.cardBg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  emptyTitle: { fontSize: 18, fontWeight: "600", color: Colors.offWhite },
  emptyText: { fontSize: 14, color: Colors.mutedText, textAlign: "center", lineHeight: 22 },
  startButton: {
    marginTop: 8,
    backgroundColor: Colors.gold,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  startButtonText: { fontSize: 15, fontWeight: "700", color: Colors.deepIndigo },

  // FAB
  fab: {
    position: "absolute",
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.gold,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },

  // Note editor modal
  modalContainer: { flex: 1, backgroundColor: Colors.deepIndigo },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
  },
  modalCancel: { fontSize: 16, color: Colors.mutedText },
  modalTitle: { fontSize: 17, fontWeight: "600", color: Colors.white },
  modalSave: { fontSize: 16, fontWeight: "700", color: Colors.gold },
  modalBody: { flex: 1, padding: 20, gap: 12 },
  clientInput: {
    backgroundColor: Colors.cardBg,
    borderRadius: 12,
    padding: 14,
    fontSize: 17,
    fontWeight: "600",
    color: Colors.white,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  contentInput: {
    flex: 1,
    backgroundColor: Colors.cardBg,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: Colors.offWhite,
    lineHeight: 24,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },

  // Note viewer modal
  viewModal: { flex: 1, backgroundColor: Colors.deepIndigo },
  viewModalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
  },
  viewModalActions: { flexDirection: "row", gap: 8 },
  viewAction: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.cardBg,
    alignItems: "center",
    justifyContent: "center",
  },
  viewContent: { padding: 20, gap: 4 },
  viewClient: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  viewDate: { fontSize: 13, color: Colors.mutedText, marginBottom: 16 },
  viewBody: { fontSize: 16, color: Colors.offWhite, lineHeight: 26 },
});
