import React, { useState, useMemo, useCallback } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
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

import Colors from "@/constants/colors";
import { useAdvanced } from "@/contexts/AdvancedContext";
import { AdvancedPaywall } from "@/components/AdvancedPaywall";
import {
  CLASSIC_CARDS,
  ClassicCard,
  SUIT_LABELS,
  SUIT_COLORS,
  Suit,
} from "@/data/tarotClassicCards";
import {
  SPREADS,
  SpreadType,
  DrawnCard,
  generateTarotReading,
  generateTarotClientReportHTML,
} from "@/utils/tarotReadingGenerator";
import { saveReport } from "@/utils/reportsStorage";

const SPREAD_ORDER: SpreadType[] = ["yes-no", "past-present-future", "relationship", "celtic-cross"];
const SUIT_ORDER: Suit[] = ["major", "wands", "cups", "swords", "pentacles"];

const SPREAD_ICONS: Record<SpreadType, string> = {
  "yes-no": "help-circle",
  "past-present-future": "clock",
  "relationship": "heart",
  "celtic-cross": "grid",
};

const ADVANCED_PURPLE = "#9b59b6";

// ── Card Picker Modal ─────────────────────────────────────────────────────────
interface CardPickerProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (card: ClassicCard, reversed: boolean) => void;
  alreadyUsed: Set<string>;
}

function CardPickerModal({ visible, onClose, onSelect, alreadyUsed }: CardPickerProps) {
  const [search, setSearch] = useState("");
  const [pendingCard, setPendingCard] = useState<ClassicCard | null>(null);
  const [pendingReversed, setPendingReversed] = useState(false);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return CLASSIC_CARDS.filter(
      (c) =>
        !alreadyUsed.has(c.id) &&
        (c.name.toLowerCase().includes(q) ||
          c.keywords.some((k) => k.toLowerCase().includes(q)) ||
          SUIT_LABELS[c.suit].toLowerCase().includes(q))
    );
  }, [search, alreadyUsed]);

  const bySuit = useMemo(() => {
    const map: Partial<Record<Suit, ClassicCard[]>> = {};
    SUIT_ORDER.forEach((s) => {
      const cards = filtered.filter((c) => c.suit === s);
      if (cards.length) map[s] = cards;
    });
    return map;
  }, [filtered]);

  const sections = useMemo(() => {
    const result: Array<{ type: "header"; suit: Suit } | { type: "card"; card: ClassicCard }> = [];
    SUIT_ORDER.forEach((s) => {
      const cards = bySuit[s];
      if (cards) {
        result.push({ type: "header", suit: s });
        cards.forEach((card) => result.push({ type: "card", card }));
      }
    });
    return result;
  }, [bySuit]);

  const handleConfirm = () => {
    if (!pendingCard) return;
    onSelect(pendingCard, pendingReversed);
    setPendingCard(null);
    setPendingReversed(false);
    setSearch("");
  };

  const handleClose = () => {
    setPendingCard(null);
    setPendingReversed(false);
    setSearch("");
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={handleClose}>
      <View style={cpStyles.container}>
        {/* Header */}
        <View style={cpStyles.header}>
          <TouchableOpacity onPress={handleClose}>
            <Text style={cpStyles.cancel}>Cancel</Text>
          </TouchableOpacity>
          <Text style={cpStyles.title}>Choose a Card</Text>
          <TouchableOpacity onPress={handleConfirm} disabled={!pendingCard}>
            <Text style={[cpStyles.confirm, !pendingCard && cpStyles.confirmDisabled]}>
              Confirm
            </Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={cpStyles.searchRow}>
          <Feather name="search" size={16} color={Colors.mutedText} />
          <TextInput
            style={cpStyles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Search cards or suits…"
            placeholderTextColor={Colors.mutedText}
            returnKeyType="search"
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <Feather name="x" size={16} color={Colors.mutedText} />
            </TouchableOpacity>
          )}
        </View>

        {/* Pending card preview */}
        {pendingCard && (
          <View style={cpStyles.preview}>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={cpStyles.previewName}>{pendingCard.name}</Text>
              <Text style={cpStyles.previewKw}>{pendingCard.keywords.join("  ·  ")}</Text>
              <Text style={cpStyles.previewImagery} numberOfLines={3}>{pendingCard.imagery}</Text>
            </View>
            <View style={cpStyles.orientationRow}>
              <TouchableOpacity
                style={[cpStyles.orientBtn, !pendingReversed && cpStyles.orientBtnActive]}
                onPress={() => setPendingReversed(false)}
              >
                <Text style={[cpStyles.orientText, !pendingReversed && cpStyles.orientTextActive]}>↑ Upright</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[cpStyles.orientBtn, pendingReversed && cpStyles.orientBtnActive]}
                onPress={() => setPendingReversed(true)}
              >
                <Text style={[cpStyles.orientText, pendingReversed && cpStyles.orientTextActive]}>↓ Reversed</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Card list */}
        <FlatList
          data={sections}
          keyExtractor={(item) => item.type === "header" ? `h-${item.suit}` : item.card.id}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => {
            if (item.type === "header") {
              return (
                <View style={[cpStyles.suitHeader, { borderLeftColor: SUIT_COLORS[item.suit] }]}>
                  <Text style={[cpStyles.suitLabel, { color: SUIT_COLORS[item.suit] }]}>
                    {SUIT_LABELS[item.suit]}
                  </Text>
                </View>
              );
            }
            const isSelected = pendingCard?.id === item.card.id;
            return (
              <TouchableOpacity
                style={[cpStyles.cardRow, isSelected && cpStyles.cardRowSelected]}
                onPress={() => {
                  setPendingCard(item.card);
                  Haptics.selectionAsync();
                }}
                activeOpacity={0.7}
              >
                <View style={[cpStyles.suitDot, { backgroundColor: SUIT_COLORS[item.card.suit] + "30", borderColor: SUIT_COLORS[item.card.suit] + "60" }]}>
                  <Text style={[cpStyles.suitDotText, { color: SUIT_COLORS[item.card.suit] }]}>
                    {item.card.number}
                  </Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={cpStyles.cardName}>{item.card.name}</Text>
                  <Text style={cpStyles.cardKw} numberOfLines={1}>{item.card.keywords.join("  ·  ")}</Text>
                </View>
                {isSelected && <Feather name="check-circle" size={18} color={ADVANCED_PURPLE} />}
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </Modal>
  );
}

const cpStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepIndigo },
  header: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    padding: 20, borderBottomWidth: 1, borderBottomColor: Colors.separator,
  },
  cancel: { fontSize: 16, color: Colors.mutedText },
  title: { fontSize: 17, fontWeight: "600", color: Colors.white },
  confirm: { fontSize: 16, fontWeight: "700", color: ADVANCED_PURPLE },
  confirmDisabled: { opacity: 0.35 },
  searchRow: {
    flexDirection: "row", alignItems: "center", gap: 10,
    margin: 12, backgroundColor: Colors.cardBg,
    borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10,
    borderWidth: 1, borderColor: Colors.cardBorder,
  },
  searchInput: { flex: 1, fontSize: 15, color: Colors.white },
  preview: {
    backgroundColor: "#2d1060",
    borderWidth: 1, borderColor: ADVANCED_PURPLE + "50",
    borderRadius: 14, margin: 12, padding: 14,
    flexDirection: "row", alignItems: "center", gap: 12,
  },
  previewName: { fontSize: 16, fontWeight: "600", color: Colors.white },
  previewKw: { fontSize: 12, color: ADVANCED_PURPLE },
  previewImagery: { fontSize: 12, color: Colors.mutedText, lineHeight: 18, fontStyle: "italic" },
  orientationRow: { flexDirection: "row", gap: 6 },
  orientBtn: {
    paddingHorizontal: 10, paddingVertical: 7, borderRadius: 10,
    borderWidth: 1, borderColor: Colors.separator,
  },
  orientBtnActive: { backgroundColor: ADVANCED_PURPLE, borderColor: ADVANCED_PURPLE },
  orientText: { fontSize: 12, fontWeight: "600", color: Colors.mutedText },
  orientTextActive: { color: Colors.white },
  suitHeader: {
    paddingHorizontal: 16, paddingVertical: 8, borderLeftWidth: 3, marginLeft: 12,
    marginTop: 8,
  },
  suitLabel: { fontSize: 11, fontWeight: "700", letterSpacing: 1.5, textTransform: "uppercase" },
  cardRow: {
    flexDirection: "row", alignItems: "center", gap: 12,
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: Colors.separator + "40",
  },
  cardRowSelected: { backgroundColor: ADVANCED_PURPLE + "15" },
  suitDot: {
    width: 38, height: 38, borderRadius: 10, borderWidth: 1,
    alignItems: "center", justifyContent: "center",
  },
  suitDotText: { fontSize: 11, fontWeight: "700" },
  cardName: { fontSize: 15, color: Colors.white, fontWeight: "500" },
  cardKw: { fontSize: 12, color: Colors.mutedText, marginTop: 2 },
});

// ── Client Report Modal ───────────────────────────────────────────────────────
interface ReportModalProps {
  visible: boolean;
  onClose: () => void;
  spreadType: SpreadType;
  cards: DrawnCard[];
  narrative: string;
}

function TarotReportModal({ visible, onClose, spreadType, cards, narrative }: ReportModalProps) {
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [generating, setGenerating] = useState(false);
  const [done, setDone] = useState(false);

  const handleGenerate = async () => {
    if (!clientName.trim()) {
      Alert.alert("Name required", "Please enter the client's name.");
      return;
    }
    setGenerating(true);
    try {
      const html = generateTarotClientReportHTML(spreadType, cards, narrative, clientName.trim(), clientEmail.trim());
      const now = Date.now();
      const reportRecord = {
        id: now.toString() + Math.random().toString(36).slice(2, 7),
        clientName: clientName.trim(),
        clientEmail: clientEmail.trim(),
        spreadName: SPREADS[spreadType].name,
        date: new Date(now).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" }),
        createdAt: now,
        html,
      };
      if (Platform.OS === "web") {
        const blob = new Blob([html], { type: "text/html" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${clientName.trim().replace(/\s+/g, "_")}_Tarot_Reading.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } else {
        const { uri } = await Print.printToFileAsync({ html, base64: false });
        const canShare = await Sharing.isAvailableAsync();
        if (canShare) {
          await Sharing.shareAsync(uri, { mimeType: "application/pdf", dialogTitle: `${clientName.trim()} — Tarot Report`, UTI: "com.adobe.pdf" });
        } else {
          Alert.alert("PDF saved", `Saved to: ${uri}`);
        }
      }
      await saveReport(reportRecord);
      setDone(true);
    } catch {
      Alert.alert("Error", "Could not generate the report. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  const handleClose = () => {
    setClientName(""); setClientEmail(""); setDone(false);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={handleClose}>
      <View style={rmStyles.container}>
        <View style={rmStyles.header}>
          <TouchableOpacity onPress={handleClose}><Text style={rmStyles.cancel}>Cancel</Text></TouchableOpacity>
          <Text style={rmStyles.title}>Export Client Report</Text>
          <View style={{ width: 60 }} />
        </View>
        <ScrollView contentContainerStyle={rmStyles.body}>
          <Text style={rmStyles.label}>Client Name *</Text>
          <TextInput
            style={rmStyles.input}
            value={clientName}
            onChangeText={setClientName}
            placeholder="Full name…"
            placeholderTextColor={Colors.mutedText}
            returnKeyType="next"
          />
          <Text style={rmStyles.label}>Client Email (optional)</Text>
          <TextInput
            style={rmStyles.input}
            value={clientEmail}
            onChangeText={setClientEmail}
            placeholder="email@example.com"
            placeholderTextColor={Colors.mutedText}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="done"
          />
          <Text style={rmStyles.note}>
            A styled PDF report for the {SPREADS[spreadType].name} reading will be generated and shared. It will also be saved to your Notes → Client Reports tab.
          </Text>
          {done ? (
            <View style={rmStyles.successRow}>
              <Feather name="check-circle" size={20} color="#5cb85c" />
              <Text style={rmStyles.successText}>Report generated & saved to Notes</Text>
            </View>
          ) : (
            <TouchableOpacity style={rmStyles.cta} onPress={handleGenerate} disabled={generating}>
              {generating ? <ActivityIndicator color={Colors.deepIndigo} /> : <Text style={rmStyles.ctaText}>Generate & Share Report</Text>}
            </TouchableOpacity>
          )}
        </ScrollView>
      </View>
    </Modal>
  );
}

const rmStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepIndigo },
  header: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    padding: 20, borderBottomWidth: 1, borderBottomColor: Colors.separator,
  },
  cancel: { fontSize: 16, color: Colors.mutedText },
  title: { fontSize: 17, fontWeight: "600", color: Colors.white },
  body: { padding: 24, gap: 10 },
  label: { fontSize: 12, fontWeight: "600", color: Colors.mutedText, letterSpacing: 1, textTransform: "uppercase" },
  input: {
    backgroundColor: Colors.cardBg, borderRadius: 12, padding: 14,
    fontSize: 16, color: Colors.white, borderWidth: 1, borderColor: Colors.cardBorder,
    marginBottom: 6,
  },
  note: { fontSize: 13, color: Colors.mutedText, lineHeight: 20, marginTop: 8, marginBottom: 4 },
  cta: {
    backgroundColor: ADVANCED_PURPLE, borderRadius: 14, paddingVertical: 16,
    alignItems: "center", marginTop: 8,
  },
  ctaText: { fontSize: 16, fontWeight: "700", color: Colors.white },
  successRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 12 },
  successText: { fontSize: 15, color: "#5cb85c", fontWeight: "600" },
});

// ── Main Screen ───────────────────────────────────────────────────────────────
export default function TarotScreen() {
  const { isAdvanced } = useAdvanced();
  const insets = useSafeAreaInsets();

  const [selectedSpread, setSelectedSpread] = useState<SpreadType | null>(null);
  const [drawnCards, setDrawnCards] = useState<(DrawnCard | null)[]>([]);
  const [pickingSlot, setPickingSlot] = useState<number | null>(null);
  const [narrative, setNarrative] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [showReport, setShowReport] = useState(false);

  // Derive spread from selection (safe before early return — not a hook)
  const spread = selectedSpread ? SPREADS[selectedSpread] : null;

  // useMemo MUST be called before any early return to respect Rules of Hooks
  const groupedPositions = useMemo(() => {
    if (!spread) return [];
    const groups: Array<{ label: string | undefined; indices: number[] }> = [];
    spread.positions.forEach((pos, i) => {
      const last = groups[groups.length - 1];
      if (last && last.label === pos.groupLabel) {
        last.indices.push(i);
      } else {
        groups.push({ label: pos.groupLabel, indices: [i] });
      }
    });
    return groups;
  }, [spread]);

  const topPadding = Platform.OS === "web" ? 67 : 0;
  const bottomPadding = Platform.OS === "web" ? 84 : insets.bottom + 60;

  // Early return AFTER all hooks
  if (!isAdvanced) {
    return <AdvancedPaywall />;
  }

  const usedIds = new Set(drawnCards.filter(Boolean).map((d) => d!.card.id));
  const allFilled = spread && drawnCards.length === spread.positions.length && drawnCards.every(Boolean);

  const handleSelectSpread = (type: SpreadType) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedSpread(type);
    setDrawnCards(new Array(SPREADS[type].positions.length).fill(null));
    setNarrative(null);
  };

  const handleReset = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert("Start Over?", "This will clear all chosen cards and the reading.", [
      { text: "Cancel", style: "cancel" },
      { text: "Reset", style: "destructive", onPress: () => { setSelectedSpread(null); setDrawnCards([]); setNarrative(null); } },
    ]);
  };

  const handleCardSelect = (card: ClassicCard, reversed: boolean) => {
    if (pickingSlot === null) return;
    const updated = [...drawnCards];
    updated[pickingSlot] = { card, reversed };
    setDrawnCards(updated);
    setPickingSlot(null);
    setNarrative(null);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleGenerate = async () => {
    if (!selectedSpread || !allFilled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setGenerating(true);
    await new Promise((r) => setTimeout(r, 800));
    const result = generateTarotReading(selectedSpread, drawnCards as DrawnCard[]);
    setNarrative(result);
    setGenerating(false);
  };

  return (
    <View style={[styles.container, { paddingTop: topPadding }]}>
      {/* Top Bar */}
      <View style={[styles.topBar, { paddingTop: Platform.OS === "web" ? 0 : insets.top + 12 }]}>
        <View style={styles.topBarRow}>
          <View>
            <Text style={styles.title}>Traditional Tarot</Text>
            <Text style={styles.subtitle}>Classic 78-card readings</Text>
          </View>
          <View style={styles.advBadge}>
            <Text style={styles.advBadgeText}>ADVANCED</Text>
          </View>
        </View>
        {selectedSpread && (
          <View style={styles.spreadHeaderRow}>
            <View style={styles.spreadNamePill}>
              <Text style={styles.spreadNameText}>{spread?.name}</Text>
            </View>
            <TouchableOpacity onPress={handleReset} style={styles.resetBtn}>
              <Feather name="refresh-ccw" size={14} color={Colors.mutedText} />
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: bottomPadding }]}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── SPREAD SELECTOR ── */}
        {!selectedSpread && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Choose a Spread</Text>
            {SPREAD_ORDER.map((type) => {
              const info = SPREADS[type];
              const count = info.positions.length;
              return (
                <TouchableOpacity
                  key={type}
                  style={styles.spreadCard}
                  onPress={() => handleSelectSpread(type)}
                  activeOpacity={0.75}
                >
                  <View style={styles.spreadCardIcon}>
                    <Feather name={SPREAD_ICONS[type] as any} size={22} color={ADVANCED_PURPLE} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.spreadCardName}>{info.name}</Text>
                    <Text style={styles.spreadCardDesc}>{info.description}</Text>
                  </View>
                  <View style={styles.cardCountPill}>
                    <Text style={styles.cardCountText}>{count} {count === 1 ? "card" : "cards"}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* ── CARD SLOTS ── */}
        {selectedSpread && !narrative && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Your Cards</Text>
            <Text style={styles.sectionHint}>Tap each position to draw a card from the full 78-card deck</Text>

            {groupedPositions.map((group, gi) => (
              <View key={gi}>
                {group.label && (
                  <View style={styles.groupHeader}>
                    <Text style={styles.groupLabel}>{group.label}</Text>
                  </View>
                )}
                {group.indices.map((idx) => {
                  const pos = spread!.positions[idx];
                  const drawn = drawnCards[idx];
                  return (
                    <TouchableOpacity
                      key={idx}
                      style={[styles.slotCard, drawn && styles.slotCardFilled]}
                      onPress={() => setPickingSlot(idx)}
                      activeOpacity={0.75}
                    >
                      <View style={[styles.slotNum, drawn && styles.slotNumFilled]}>
                        <Text style={[styles.slotNumText, drawn && styles.slotNumTextFilled]}>
                          {idx + 1}
                        </Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.slotLabel}>{pos.label}</Text>
                        {drawn ? (
                          <>
                            <Text style={styles.slotCardName}>{drawn.card.name}</Text>
                            <Text style={[styles.slotOrientation, drawn.reversed && styles.slotOrientationRev]}>
                              {drawn.reversed ? "↓ Reversed" : "↑ Upright"}
                            </Text>
                          </>
                        ) : (
                          <Text style={styles.slotEmpty}>{pos.description}</Text>
                        )}
                      </View>
                      <Feather
                        name={drawn ? "refresh-cw" : "plus-circle"}
                        size={18}
                        color={drawn ? Colors.mutedText : ADVANCED_PURPLE}
                      />
                    </TouchableOpacity>
                  );
                })}
              </View>
            ))}

            {allFilled && (
              <TouchableOpacity
                style={styles.generateBtn}
                onPress={handleGenerate}
                disabled={generating}
                activeOpacity={0.85}
              >
                {generating ? (
                  <ActivityIndicator color={Colors.white} />
                ) : (
                  <>
                    <Feather name="book-open" size={18} color={Colors.white} />
                    <Text style={styles.generateBtnText}>Generate Reading</Text>
                  </>
                )}
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* ── READING NARRATIVE ── */}
        {narrative && selectedSpread && (
          <View style={styles.section}>
            {/* Card summary grid */}
            <Text style={styles.sectionTitle}>Your Reading</Text>
            <Text style={styles.readingSpreadName}>{spread?.name}</Text>

            {/* Per-card breakdown */}
            {(drawnCards as DrawnCard[]).map((drawn, i) => {
              const pos = spread!.positions[i];
              const suitColor = SUIT_COLORS[drawn.card.suit];
              return (
                <View key={i} style={styles.readingCard}>
                  <View style={styles.readingCardHeader}>
                    <View style={[styles.readingPosLabel, { borderLeftColor: suitColor }]}>
                      <Text style={styles.readingPosText}>{pos.label}</Text>
                    </View>
                    <View style={[styles.readingSuitPill, { backgroundColor: suitColor + "20" }]}>
                      <Text style={[styles.readingSuitText, { color: suitColor }]}>
                        {drawn.reversed ? "↓ Reversed" : "↑ Upright"}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.readingCardName}>{drawn.card.name}</Text>
                  <Text style={styles.readingCardKw}>{drawn.card.keywords.join("  ·  ")}</Text>
                  <Text style={styles.readingImagery}>{drawn.card.imagery}</Text>
                  <Text style={styles.readingMeaning}>
                    {drawn.reversed ? drawn.card.reversed : drawn.card.upright}
                  </Text>
                </View>
              );
            })}

            {/* Narrative synthesis */}
            <View style={styles.synthesisBox}>
              <View style={styles.synthesisHeader}>
                <Feather name="feather" size={16} color={ADVANCED_PURPLE} />
                <Text style={styles.synthesisTitle}>The Connected Story</Text>
              </View>
              {narrative.split("\n").filter(Boolean).map((line, i) => {
                const isDivider = line.startsWith("──") || line === "THE STORY";
                return isDivider ? (
                  <Text key={i} style={styles.synthesisDivider}>{line.replace(/─/g, "").trim()}</Text>
                ) : (
                  <Text key={i} style={styles.synthesisText}>{line}</Text>
                );
              })}
            </View>

            {/* Actions */}
            <TouchableOpacity
              style={styles.reportBtn}
              onPress={() => setShowReport(true)}
              activeOpacity={0.85}
            >
              <Feather name="file-text" size={16} color={Colors.white} />
              <Text style={styles.reportBtnText}>Export Client Report</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.newSpreadBtn}
              onPress={handleReset}
              activeOpacity={0.85}
            >
              <Feather name="refresh-ccw" size={16} color={Colors.mutedText} />
              <Text style={styles.newSpreadBtnText}>New Reading</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Card Picker */}
      <CardPickerModal
        visible={pickingSlot !== null}
        onClose={() => setPickingSlot(null)}
        onSelect={handleCardSelect}
        alreadyUsed={usedIds}
      />

      {/* Report Modal */}
      {narrative && selectedSpread && (
        <TarotReportModal
          visible={showReport}
          onClose={() => setShowReport(false)}
          spreadType={selectedSpread}
          cards={drawnCards as DrawnCard[]}
          narrative={narrative}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepIndigo },
  topBar: {
    paddingHorizontal: 20, paddingBottom: 14,
    borderBottomWidth: 1, borderBottomColor: Colors.separator, gap: 10,
  },
  topBarRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  title: {
    fontSize: 28, fontWeight: "700", color: Colors.white,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  subtitle: { fontSize: 12, color: Colors.mutedText },
  advBadge: {
    backgroundColor: "#6c3483", paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 20, marginTop: 4,
  },
  advBadgeText: { fontSize: 10, fontWeight: "700", color: "#e8daef", letterSpacing: 1.5 },
  spreadHeaderRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  spreadNamePill: {
    backgroundColor: ADVANCED_PURPLE + "25", paddingHorizontal: 12, paddingVertical: 5,
    borderRadius: 10, borderWidth: 1, borderColor: ADVANCED_PURPLE + "40",
  },
  spreadNameText: { fontSize: 13, fontWeight: "600", color: ADVANCED_PURPLE },
  resetBtn: { flexDirection: "row", alignItems: "center", gap: 5 },
  resetText: { fontSize: 13, color: Colors.mutedText },

  scrollContent: { padding: 16 },
  section: { gap: 12 },
  sectionTitle: { fontSize: 20, fontWeight: "700", color: Colors.white, marginBottom: 2 },
  sectionHint: { fontSize: 13, color: Colors.mutedText, marginBottom: 6 },

  // Spread selector
  spreadCard: {
    flexDirection: "row", alignItems: "center", gap: 14,
    backgroundColor: Colors.cardBg, borderRadius: 16,
    borderWidth: 1, borderColor: Colors.cardBorder,
    padding: 16,
  },
  spreadCardIcon: {
    width: 48, height: 48, borderRadius: 14,
    backgroundColor: ADVANCED_PURPLE + "20",
    borderWidth: 1, borderColor: ADVANCED_PURPLE + "40",
    alignItems: "center", justifyContent: "center",
  },
  spreadCardName: { fontSize: 17, fontWeight: "700", color: Colors.white },
  spreadCardDesc: { fontSize: 13, color: Colors.mutedText, marginTop: 3, lineHeight: 18 },
  cardCountPill: {
    backgroundColor: Colors.separator, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8,
  },
  cardCountText: { fontSize: 11, fontWeight: "600", color: Colors.mutedText },

  // Group header
  groupHeader: {
    marginTop: 8, marginBottom: 4, paddingLeft: 4,
    borderLeftWidth: 3, borderLeftColor: ADVANCED_PURPLE,
  },
  groupLabel: { fontSize: 11, fontWeight: "700", color: ADVANCED_PURPLE, letterSpacing: 1.5, textTransform: "uppercase" },

  // Slot cards
  slotCard: {
    flexDirection: "row", alignItems: "center", gap: 12,
    backgroundColor: Colors.cardBg, borderRadius: 14,
    borderWidth: 1, borderColor: Colors.cardBorder,
    borderStyle: "dashed", padding: 14,
  },
  slotCardFilled: { borderStyle: "solid", borderColor: ADVANCED_PURPLE + "50" },
  slotNum: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: Colors.separator,
    alignItems: "center", justifyContent: "center",
  },
  slotNumFilled: { backgroundColor: ADVANCED_PURPLE + "30" },
  slotNumText: { fontSize: 14, fontWeight: "700", color: Colors.mutedText },
  slotNumTextFilled: { color: ADVANCED_PURPLE },
  slotLabel: { fontSize: 13, fontWeight: "600", color: Colors.offWhite, marginBottom: 2 },
  slotCardName: { fontSize: 16, fontWeight: "700", color: Colors.white },
  slotOrientation: { fontSize: 12, color: Colors.mutedText, marginTop: 2 },
  slotOrientationRev: { color: "#c39bd3" },
  slotEmpty: { fontSize: 13, color: Colors.mutedText, fontStyle: "italic" },

  // Generate button
  generateBtn: {
    flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10,
    backgroundColor: ADVANCED_PURPLE, borderRadius: 16, paddingVertical: 18,
    marginTop: 8,
    shadowColor: ADVANCED_PURPLE, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.45, shadowRadius: 10, elevation: 6,
  },
  generateBtnText: { fontSize: 17, fontWeight: "700", color: Colors.white },

  // Reading view
  readingSpreadName: {
    fontSize: 13, color: ADVANCED_PURPLE, fontWeight: "600",
    letterSpacing: 1, textTransform: "uppercase", marginTop: -6, marginBottom: 4,
  },
  readingCard: {
    backgroundColor: Colors.cardBg, borderRadius: 14,
    borderWidth: 1, borderColor: Colors.cardBorder,
    padding: 16, gap: 6,
  },
  readingCardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  readingPosLabel: { borderLeftWidth: 3, paddingLeft: 8 },
  readingPosText: { fontSize: 11, fontWeight: "700", color: Colors.mutedText, letterSpacing: 1, textTransform: "uppercase" },
  readingSuitPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  readingSuitText: { fontSize: 11, fontWeight: "600" },
  readingCardName: { fontSize: 18, fontWeight: "700", color: Colors.white },
  readingCardKw: { fontSize: 12, color: ADVANCED_PURPLE },
  readingImagery: {
    fontSize: 13, color: Colors.mutedText, lineHeight: 20, fontStyle: "italic",
    borderLeftWidth: 2, borderLeftColor: Colors.separator + "80", paddingLeft: 10, marginTop: 2,
  },
  readingMeaning: { fontSize: 14, color: Colors.offWhite, lineHeight: 22, marginTop: 6 },

  // Synthesis
  synthesisBox: {
    backgroundColor: "#160b30", borderRadius: 16,
    borderWidth: 1, borderColor: ADVANCED_PURPLE + "40",
    padding: 20, gap: 10,
  },
  synthesisHeader: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 4 },
  synthesisTitle: { fontSize: 16, fontWeight: "700", color: ADVANCED_PURPLE },
  synthesisText: { fontSize: 15, color: Colors.offWhite, lineHeight: 26 },
  synthesisDivider: {
    fontSize: 11, fontWeight: "700", color: ADVANCED_PURPLE,
    letterSpacing: 2, textTransform: "uppercase",
    borderTopWidth: 1, borderTopColor: ADVANCED_PURPLE + "30",
    paddingTop: 10, marginTop: 4,
  },

  // Action buttons
  reportBtn: {
    flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8,
    backgroundColor: ADVANCED_PURPLE, borderRadius: 14, paddingVertical: 15,
  },
  reportBtnText: { fontSize: 16, fontWeight: "700", color: Colors.white },
  newSpreadBtn: {
    flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8,
    backgroundColor: Colors.cardBg, borderRadius: 14, paddingVertical: 14,
    borderWidth: 1, borderColor: Colors.cardBorder,
  },
  newSpreadBtnText: { fontSize: 16, fontWeight: "600", color: Colors.mutedText },
});
