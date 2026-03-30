import React, { useState, useCallback } from "react";
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import Colors from "@/constants/colors";
import { PremiumPaywall } from "@/components/PremiumPaywall";
import { usePremium } from "@/contexts/PremiumContext";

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
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function NotesScreen() {
  const { isPremium } = usePremium();
  const insets = useSafeAreaInsets();
  const [notes, setNotes] = useState<SessionNote[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingNote, setEditingNote] = useState<SessionNote | null>(null);
  const [clientName, setClientName] = useState("");
  const [content, setContent] = useState("");
  const [viewingNote, setViewingNote] = useState<SessionNote | null>(null);

  const topPadding = Platform.OS === "web" ? 67 : 0;
  const bottomPadding = Platform.OS === "web" ? 84 : 0;

  useFocusEffect(
    useCallback(() => {
      if (isPremium) loadNotes().then(setNotes);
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

  return (
    <View style={[styles.container, { paddingTop: topPadding }]}>
      <View style={[styles.topBar, { paddingTop: Platform.OS === "web" ? 0 : insets.top + 12 }]}>
        <Text style={styles.title}>Session Notes</Text>
        <Text style={styles.subtitle}>Private notes for your client readings</Text>
      </View>

      {notes.length === 0 ? (
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <Feather name="book" size={32} color={Colors.gold + "80"} />
          </View>
          <Text style={styles.emptyTitle}>No session notes yet</Text>
          <Text style={styles.emptyText}>
            Keep private notes for each client reading
          </Text>
          <TouchableOpacity style={styles.startButton} onPress={openNewNote}>
            <Text style={styles.startButtonText}>Create First Note</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.noteItem}
              onPress={() => setViewingNote(item)}
              activeOpacity={0.7}
            >
              <View style={styles.noteHeader}>
                <Text style={styles.noteClient}>{item.clientName}</Text>
                <Text style={styles.noteDate}>{item.date}</Text>
              </View>
              <Text style={styles.notePreview} numberOfLines={2}>
                {item.content || "No content"}
              </Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={[styles.list, { paddingBottom: bottomPadding + 80 }]}
        />
      )}

      {notes.length > 0 && (
        <TouchableOpacity style={[styles.fab, { bottom: bottomPadding + 20 }]} onPress={openNewNote}>
          <Feather name="plus" size={24} color={Colors.deepIndigo} />
        </TouchableOpacity>
      )}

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
                <TouchableOpacity
                  onPress={() => deleteNote(viewingNote.id)}
                  style={styles.viewAction}
                >
                  <Feather name="trash-2" size={18} color={Colors.accentPink} />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.viewContent}>
              <Text style={styles.viewClient}>{viewingNote.clientName}</Text>
              <Text style={styles.viewDate}>{viewingNote.date}</Text>
              <Text style={styles.viewBody}>{viewingNote.content || "No content"}</Text>
            </View>
          </View>
        )}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.deepIndigo,
  },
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
  subtitle: {
    fontSize: 12,
    color: Colors.mutedText,
    marginTop: 2,
  },
  list: {
    padding: 16,
    gap: 10,
  },
  noteItem: {
    backgroundColor: Colors.cardBg,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: 10,
    gap: 6,
  },
  noteHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  noteClient: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.white,
  },
  noteDate: {
    fontSize: 12,
    color: Colors.mutedText,
  },
  notePreview: {
    fontSize: 13,
    color: Colors.mutedText,
    lineHeight: 20,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingBottom: 60,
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
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.offWhite,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.mutedText,
    textAlign: "center",
    paddingHorizontal: 30,
    lineHeight: 22,
  },
  startButton: {
    marginTop: 8,
    backgroundColor: Colors.gold,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  startButtonText: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.deepIndigo,
  },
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
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.deepIndigo,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
  },
  modalCancel: {
    fontSize: 16,
    color: Colors.mutedText,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: Colors.white,
  },
  modalSave: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.gold,
  },
  modalBody: {
    flex: 1,
    padding: 20,
    gap: 12,
  },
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
  viewModal: {
    flex: 1,
    backgroundColor: Colors.deepIndigo,
  },
  viewModalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
  },
  viewModalActions: {
    flexDirection: "row",
    gap: 8,
  },
  viewAction: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.cardBg,
    alignItems: "center",
    justifyContent: "center",
  },
  viewContent: {
    padding: 20,
    gap: 4,
  },
  viewClient: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  viewDate: {
    fontSize: 13,
    color: Colors.mutedText,
    marginBottom: 16,
  },
  viewBody: {
    fontSize: 16,
    color: Colors.offWhite,
    lineHeight: 26,
  },
});
