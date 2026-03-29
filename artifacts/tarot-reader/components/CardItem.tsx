import React from "react";
import { StyleSheet, Text, TouchableOpacity, View, Platform } from "react-native";
import { TarotCard, categoryInfo } from "@/data/cards";
import Colors from "@/constants/colors";

interface CardItemProps {
  card: TarotCard;
  onPress: (card: TarotCard) => void;
}

export function CardItem({ card, onPress }: CardItemProps) {
  const catInfo = categoryInfo[card.category];

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(card)}
      activeOpacity={0.7}
    >
      <View style={[styles.numberBadge, { backgroundColor: catInfo.color + "33" }]}>
        <Text style={[styles.number, { color: catInfo.color }]}>{card.number}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.name}>{card.name}</Text>
        <Text style={styles.keywords} numberOfLines={1}>
          {card.keywords.slice(0, 3).join(" · ")}
        </Text>
      </View>
      <View style={[styles.categoryDot, { backgroundColor: catInfo.color }]} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
    gap: 12,
  },
  numberBadge: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  number: {
    fontSize: 14,
    fontWeight: "700",
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.offWhite,
    marginBottom: 2,
  },
  keywords: {
    fontSize: 12,
    color: Colors.mutedText,
  },
  categoryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
