import React, { useState, useCallback } from "react";
import {
  FlatList,
  Modal,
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
import { allCards, categoryInfo, TarotCard } from "@/data/cards";
import { CardDetail } from "@/components/CardDetail";

interface DrawnCard {
  card: TarotCard;
  position: string;
  isReversed: boolean;
}

const SPREADS = [
  {
    name: "Single Card",
    description: "One card for clarity or daily guidance",
    positions: ["Card of Focus"],
  },
  {
    name: "Past · Present · Future",
    description: "The classic three-card spread",
    positions: ["Past", "Present", "Future"],
  },
  {
    name: "Situation · Action · Outcome",
    description: "Practical guidance for a decision",
    positions: ["Situation", "Recommended Action", "Likely Outcome"],
  },
  {
    name: "Shadow Work",
    description: "Explore shadow, archetype, and transformation",
    positions: ["Current Shadow", "Active Archetype", "Transformation Needed"],
  },
  {
    name: "Celtic Cross",
    description: "Deep 6-card reading",
    positions: [
      "Present",
      "Challenge",
      "Past",
      "Future",
      "Root Cause",
      "Outcome",
    ],
  },
];

function drawRandomCards(count: number): DrawnCard[] {
  const shuffled = [...allCards].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, count);
  return selected.map((card, i) => ({
    card,
    position: "",
    isReversed: Math.random() > 0.65,
  }));
}

export default function SpreadScreen() {
  const insets = useSafeAreaInsets();
  const [selectedSpread, setSelectedSpread] = useState(SPREADS[0]);
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [viewingCard, setViewingCard] = useState<TarotCard | null>(null);
  const [showSpreadPicker, setShowSpreadPicker] = useState(false);

  const topPadding = Platform.OS === "web" ? 67 : 0;
  const bottomPadding = Platform.OS === "web" ? 84 : 0;

  const drawCards = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const drawn = drawRandomCards(selectedSpread.positions.length);
    const withPositions = drawn.map((d, i) => ({
      ...d,
      position: selectedSpread.positions[i],
    }));
    setDrawnCards(withPositions);
  }, [selectedSpread]);

  const clearReading = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setDrawnCards([]);
  }, []);

  return (
    <View style={[styles.container, { paddingTop: topPadding }]}>
      <View style={[styles.topBar, { paddingTop: Platform.OS === "web" ? 0 : insets.top + 12 }]}>
        <Text style={styles.title}>Reading</Text>
        <Text style={styles.subtitle}>Draw cards for a client session</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingBottom: bottomPadding + 20 }]}
      >
        <TouchableOpacity
          style={styles.spreadSelector}
          onPress={() => setShowSpreadPicker(true)}
        >
          <View style={styles.spreadSelectorLeft}>
            <Text style={styles.spreadSelectorLabel}>Spread</Text>
            <Text style={styles.spreadSelectorName}>{selectedSpread.name}</Text>
            <Text style={styles.spreadSelectorDesc}>{selectedSpread.description}</Text>
          </View>
          <Feather name="chevron-down" size={18} color={Colors.mutedText} />
        </TouchableOpacity>

        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.drawButton} onPress={drawCards}>
            <Feather name="shuffle" size={18} color={Colors.deepIndigo} />
            <Text style={styles.drawButtonText}>Draw Cards</Text>
          </TouchableOpacity>
          {drawnCards.length > 0 && (
            <TouchableOpacity style={styles.clearButton} onPress={clearReading}>
              <Feather name="refresh-cw" size={16} color={Colors.mutedText} />
            </TouchableOpacity>
          )}
        </View>

        {drawnCards.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Feather name="layers" size={32} color={Colors.gold + "80"} />
            </View>
            <Text style={styles.emptyTitle}>Ready for a reading</Text>
            <Text style={styles.emptyText}>
              Select a spread and draw cards to begin a client session
            </Text>
          </View>
        ) : (
          <View style={styles.drawnCards}>
            {drawnCards.map((drawn, index) => {
              const catInfo = categoryInfo[drawn.card.category];
              return (
                <TouchableOpacity
                  key={`${drawn.card.id}-${index}`}
                  style={styles.drawnCardItem}
                  onPress={() => setViewingCard(drawn.card)}
                  activeOpacity={0.7}
                >
                  <View style={styles.drawnCardLeft}>
                    <Text style={styles.positionLabel}>{drawn.position}</Text>
                    <Text style={styles.drawnCardName}>{drawn.card.name}</Text>
                    <View style={styles.drawnCardMeta}>
                      <View style={[styles.catPill, { backgroundColor: catInfo.color + "25" }]}>
                        <Text style={[styles.catPillText, { color: catInfo.color }]}>
                          {drawn.card.category}
                        </Text>
                      </View>
                      {drawn.isReversed && (
                        <View style={styles.reversedPill}>
                          <Feather name="arrow-down" size={10} color={Colors.accentPink} />
                          <Text style={styles.reversedText}>Reversed</Text>
                        </View>
                      )}
                    </View>
                  </View>
                  <Feather name="chevron-right" size={16} color={Colors.mutedText} />
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </ScrollView>

      <Modal
        visible={showSpreadPicker}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowSpreadPicker(false)}
      >
        <View style={styles.pickerModal}>
          <View style={styles.pickerHeader}>
            <Text style={styles.pickerTitle}>Choose Spread</Text>
            <TouchableOpacity onPress={() => setShowSpreadPicker(false)}>
              <Feather name="x" size={20} color={Colors.mutedText} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={SPREADS}
            keyExtractor={(item) => item.name}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.spreadOption,
                  selectedSpread.name === item.name && styles.spreadOptionSelected,
                ]}
                onPress={() => {
                  setSelectedSpread(item);
                  setDrawnCards([]);
                  setShowSpreadPicker(false);
                }}
              >
                <View style={styles.spreadOptionLeft}>
                  <Text style={styles.spreadOptionName}>{item.name}</Text>
                  <Text style={styles.spreadOptionDesc}>{item.description}</Text>
                  <Text style={styles.spreadOptionPositions}>
                    {item.positions.length} card{item.positions.length !== 1 ? "s" : ""} ·{" "}
                    {item.positions.join(", ")}
                  </Text>
                </View>
                {selectedSpread.name === item.name && (
                  <Feather name="check" size={18} color={Colors.gold} />
                )}
              </TouchableOpacity>
            )}
            contentContainerStyle={{ paddingBottom: 40 }}
          />
        </View>
      </Modal>

      <Modal
        visible={!!viewingCard}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setViewingCard(null)}
      >
        {viewingCard && (
          <CardDetail card={viewingCard} onClose={() => setViewingCard(null)} />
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
  scroll: {
    padding: 16,
    gap: 16,
  },
  spreadSelector: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.cardBg,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: 12,
  },
  spreadSelectorLeft: {
    flex: 1,
    gap: 2,
  },
  spreadSelectorLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.mutedText,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 2,
  },
  spreadSelectorName: {
    fontSize: 17,
    fontWeight: "600",
    color: Colors.white,
  },
  spreadSelectorDesc: {
    fontSize: 13,
    color: Colors.mutedText,
    marginTop: 2,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  drawButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: Colors.gold,
    borderRadius: 14,
    paddingVertical: 14,
  },
  drawButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.deepIndigo,
  },
  clearButton: {
    width: 50,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.cardBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  emptyState: {
    alignItems: "center",
    paddingTop: 40,
    gap: 10,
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
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  drawnCards: {
    gap: 10,
  },
  drawnCardItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.cardBg,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  drawnCardLeft: {
    flex: 1,
    gap: 4,
  },
  positionLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.gold,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  drawnCardName: {
    fontSize: 17,
    fontWeight: "600",
    color: Colors.white,
  },
  drawnCardMeta: {
    flexDirection: "row",
    gap: 6,
    marginTop: 4,
    alignItems: "center",
  },
  catPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  catPillText: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  reversedPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    backgroundColor: Colors.accentPink + "20",
  },
  reversedText: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.accentPink,
  },
  pickerModal: {
    flex: 1,
    backgroundColor: Colors.deepIndigo,
  },
  pickerHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
  },
  pickerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  spreadOption: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    marginHorizontal: 16,
    marginTop: 10,
    backgroundColor: Colors.cardBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  spreadOptionSelected: {
    borderColor: Colors.gold + "80",
    backgroundColor: Colors.gold + "10",
  },
  spreadOptionLeft: {
    flex: 1,
    gap: 2,
  },
  spreadOptionName: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.white,
  },
  spreadOptionDesc: {
    fontSize: 13,
    color: Colors.mutedText,
    marginTop: 2,
  },
  spreadOptionPositions: {
    fontSize: 11,
    color: Colors.mutedText,
    marginTop: 4,
  },
});
