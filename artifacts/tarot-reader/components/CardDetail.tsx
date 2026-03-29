import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import Colors from "@/constants/colors";
import { TarotCard, categoryInfo } from "@/data/cards";

interface CardDetailProps {
  card: TarotCard;
  onClose: () => void;
}

type Tab = "meaning" | "advice";

export function CardDetail({ card, onClose }: CardDetailProps) {
  const [activeTab, setActiveTab] = useState<Tab>("meaning");
  const catInfo = categoryInfo[card.category];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={[styles.categoryTag, { backgroundColor: catInfo.color + "25" }]}>
            <View style={[styles.categoryDot, { backgroundColor: catInfo.color }]} />
            <Text style={[styles.categoryLabel, { color: catInfo.color }]}>
              {catInfo.label} · #{card.number}
            </Text>
          </View>
          <Text style={styles.cardName}>{card.name}</Text>
        </View>
        <TouchableOpacity onPress={onClose} style={styles.closeBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Feather name="x" size={20} color={Colors.mutedText} />
        </TouchableOpacity>
      </View>

      <View style={styles.keywordsRow}>
        {card.keywords.map((kw) => (
          <View key={kw} style={[styles.keyword, { borderColor: catInfo.color + "50" }]}>
            <Text style={[styles.keywordText, { color: catInfo.color }]}>{kw}</Text>
          </View>
        ))}
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "meaning" && styles.tabActive]}
          onPress={() => setActiveTab("meaning")}
        >
          <Text style={[styles.tabText, activeTab === "meaning" && styles.tabTextActive]}>
            Meaning
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "advice" && styles.tabActive]}
          onPress={() => setActiveTab("advice")}
        >
          <Text style={[styles.tabText, activeTab === "advice" && styles.tabTextActive]}>
            Advice
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {activeTab === "meaning" ? (
          <>
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Feather name="arrow-up" size={14} color={Colors.goldLight} />
                <Text style={styles.sectionTitle}>Upright</Text>
              </View>
              <Text style={styles.sectionText}>{card.upright}</Text>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Feather name="arrow-down" size={14} color={Colors.accentPink} />
                <Text style={styles.sectionTitle}>Reversed</Text>
              </View>
              <Text style={styles.sectionText}>{card.reversed}</Text>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Feather name="book-open" size={14} color={Colors.mutedText} />
                <Text style={styles.sectionTitle}>Description</Text>
              </View>
              <Text style={styles.sectionText}>{card.description}</Text>
            </View>
          </>
        ) : (
          <View style={styles.adviceBox}>
            <Feather name="message-circle" size={22} color={catInfo.color} style={{ marginBottom: 12 }} />
            <Text style={styles.adviceText}>{card.advice}</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cardBg,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    padding: 20,
    paddingBottom: 12,
  },
  headerLeft: {
    flex: 1,
    gap: 6,
  },
  categoryTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  categoryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  categoryLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  cardName: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    lineHeight: 30,
  },
  closeBtn: {
    marginLeft: 12,
    marginTop: 4,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.separator,
    alignItems: "center",
    justifyContent: "center",
  },
  keywordsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  keyword: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  keywordText: {
    fontSize: 11,
    fontWeight: "500",
  },
  tabs: {
    flexDirection: "row",
    marginHorizontal: 20,
    backgroundColor: Colors.separator,
    borderRadius: 10,
    padding: 3,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: Colors.cardBorder,
  },
  tabText: {
    fontSize: 13,
    fontWeight: "500",
    color: Colors.mutedText,
  },
  tabTextActive: {
    color: Colors.white,
    fontWeight: "600",
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 16,
  },
  section: {
    backgroundColor: Colors.deepIndigo,
    borderRadius: 14,
    padding: 16,
    gap: 8,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: Colors.mutedText,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  sectionText: {
    fontSize: 15,
    color: Colors.offWhite,
    lineHeight: 24,
  },
  adviceBox: {
    backgroundColor: Colors.deepIndigo,
    borderRadius: 14,
    padding: 20,
    alignItems: "flex-start",
  },
  adviceText: {
    fontSize: 16,
    color: Colors.offWhite,
    lineHeight: 26,
    fontStyle: "italic",
  },
});
