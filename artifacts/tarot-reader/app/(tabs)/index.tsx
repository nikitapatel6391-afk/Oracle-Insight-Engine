import React, { useState, useMemo, useCallback } from "react";
import {
  FlatList,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import Colors from "@/constants/colors";
import { allCards, categoryInfo, TarotCard, CardCategory } from "@/data/cards";
import { CardItem } from "@/components/CardItem";
import { CardDetail } from "@/components/CardDetail";
import { SearchBar } from "@/components/SearchBar";

type FilterMode = "all" | CardCategory;

const FILTER_OPTIONS: { label: string; value: FilterMode; color?: string }[] = [
  { label: "All", value: "all" },
  { label: "Shadow", value: "shadow", color: Colors.shadowPurple },
  { label: "Archetype", value: "archetype", color: Colors.archetypeTeal },
  { label: "Transform", value: "transformation", color: Colors.transformGold },
];

export default function CardsScreen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterMode>("all");
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);

  const filteredCards = useMemo(() => {
    let cards = allCards;

    if (filter !== "all") {
      cards = cards.filter((c) => c.category === filter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      cards = cards.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.keywords.some((k) => k.toLowerCase().includes(q)) ||
          c.upright.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      );
    }

    return cards;
  }, [searchQuery, filter]);

  const handleCardPress = useCallback((card: TarotCard) => {
    setSelectedCard(card);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedCard(null);
  }, []);

  const topPadding = Platform.OS === "web" ? 67 : 0;
  const bottomPadding = Platform.OS === "web" ? 84 : 0;

  return (
    <View style={[styles.container, { paddingTop: topPadding }]}>
      <View style={[styles.topBar, { paddingTop: Platform.OS === "web" ? 0 : insets.top + 12 }]}>
        <Text style={styles.title}>Archetype & Shadow Cards</Text>
        <Text style={styles.subtitle}>100 Cards · Shadow · Archetype · Transformation</Text>
      </View>

      <View style={styles.searchContainer}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search by name or keyword..."
        />
      </View>

      <View style={styles.filtersRow}>
        {FILTER_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.value}
            style={[
              styles.filterChip,
              filter === opt.value && styles.filterChipActive,
              filter === opt.value && opt.color ? { backgroundColor: opt.color + "22", borderColor: opt.color + "66" } : {},
            ]}
            onPress={() => setFilter(opt.value)}
          >
            {opt.color && (
              <View style={[styles.filterDot, { backgroundColor: opt.color }]} />
            )}
            <Text
              style={[
                styles.filterText,
                filter === opt.value && styles.filterTextActive,
                filter === opt.value && opt.color ? { color: opt.color } : {},
              ]}
            >
              {opt.label}
            </Text>
            {filter !== opt.value && (
              <Text style={styles.filterCount}>
                {opt.value === "all"
                  ? allCards.length
                  : allCards.filter((c) => c.category === opt.value).length}
              </Text>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {filteredCards.length === 0 ? (
        <View style={styles.emptyState}>
          <Feather name="search" size={32} color={Colors.mutedText} />
          <Text style={styles.emptyTitle}>No cards found</Text>
          <Text style={styles.emptyText}>Try a different search term or filter</Text>
        </View>
      ) : (
        <FlatList
          data={filteredCards}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CardItem card={item} onPress={handleCardPress} />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: bottomPadding + 20 }}
        />
      )}

      <Modal
        visible={!!selectedCard}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={handleClose}
      >
        {selectedCard && (
          <CardDetail card={selectedCard} onClose={handleClose} />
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
    letterSpacing: 0.3,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
  },
  filtersRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 8,
    paddingBottom: 12,
  },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: Colors.cardBg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  filterChipActive: {},
  filterDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  filterText: {
    fontSize: 13,
    fontWeight: "500",
    color: Colors.mutedText,
  },
  filterTextActive: {
    color: Colors.white,
    fontWeight: "600",
  },
  filterCount: {
    fontSize: 11,
    color: Colors.mutedText,
    backgroundColor: Colors.separator,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 8,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingBottom: 60,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: Colors.offWhite,
    marginTop: 8,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.mutedText,
    textAlign: "center",
  },
});
