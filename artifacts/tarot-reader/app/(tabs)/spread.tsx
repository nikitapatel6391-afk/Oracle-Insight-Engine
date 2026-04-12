import React, { useState, useCallback, useMemo, useRef } from "react";
import {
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
import Colors from "@/constants/colors";
import { allCards, categoryInfo, TarotCard, CardCategory } from "@/data/cards";
import { CardDetail } from "@/components/CardDetail";
import { ClientReportModal } from "@/components/ClientReportModal";
import { PremiumPaywall } from "@/components/PremiumPaywall";
import { usePremium } from "@/contexts/PremiumContext";

interface PositionSlot {
  position: string;
  card: TarotCard | null;
  isReversed: boolean;
  requiredCategory?: CardCategory;
}

interface CardReading {
  position: string;
  card: TarotCard;
  isReversed: boolean;
  narrative: string;
}

interface FullReading {
  opening: string;
  cards: CardReading[];
  synthesis: string;
}

interface SpreadGroup {
  label: string;
  indices: number[];
}

const SPREADS = [
  {
    name: "Single Card",
    description: "One card for clarity or daily guidance",
    positions: ["Card of Focus"],
    positionCategories: undefined as CardCategory[] | undefined,
    groups: undefined as SpreadGroup[] | undefined,
  },
  {
    name: "Past · Present · Future",
    description: "The classic three-card spread",
    positions: ["Past", "Present", "Future"],
    positionCategories: undefined as CardCategory[] | undefined,
    groups: undefined as SpreadGroup[] | undefined,
  },
  {
    name: "Situation · Action · Outcome",
    description: "Practical guidance for a decision",
    positions: ["Situation", "Recommended Action", "Likely Outcome"],
    positionCategories: undefined as CardCategory[] | undefined,
    groups: undefined as SpreadGroup[] | undefined,
  },
  {
    name: "Shadow Work",
    description: "Explore shadow, archetype, and transformation",
    positions: ["Current Shadow", "Active Archetype", "Transformation Needed"],
    positionCategories: undefined as CardCategory[] | undefined,
    groups: undefined as SpreadGroup[] | undefined,
  },
  {
    name: "Celtic Cross",
    description: "Deep 6-card reading",
    positions: ["Present", "Challenge", "Past", "Future", "Root Cause", "Outcome"],
    positionCategories: undefined as CardCategory[] | undefined,
    groups: undefined as SpreadGroup[] | undefined,
  },
  {
    name: "Full Transformation",
    description: "9-card ancestral lineage reading — archetype, inherited shadows & your potential",
    positions: [
      "Your Current Archetype",
      "Shadow from Your Mother",
      "Shadow from Your Father",
      "Mother's Shadow from Her Mother",
      "Mother's Shadow from Her Father",
      "Father's Shadow from His Mother",
      "Father's Shadow from His Father",
      "Transformation Called For",
      "Your Potential Archetype",
    ],
    positionCategories: [
      "archetype",
      "shadow",
      "shadow",
      "shadow",
      "shadow",
      "shadow",
      "shadow",
      "transformation",
      "archetype",
    ] as CardCategory[],
    groups: [
      { label: "You", indices: [0] },
      { label: "Your Parents' Shadows", indices: [1, 2] },
      { label: "Your Grandparents' Shadows", indices: [3, 4, 5, 6] },
      { label: "Transformation & Potential", indices: [7, 8] },
    ] as SpreadGroup[],
  },
];

const POSITION_INTROS: Record<string, string> = {
  "Card of Focus": "The central energy calling for your attention right now is",
  "Past": "Looking at what has shaped the path that led here — in the position of the Past,",
  "Present": "In the heart of the Present moment,",
  "Future": "Turning to what is moving toward you — in the position of the Future,",
  "Situation": "The energy surrounding the current situation is held by",
  "Recommended Action": "The action the cards are calling forward is illuminated by",
  "Likely Outcome": "If this path is followed, the likely outcome is shaped by",
  "Current Shadow": "The shadow energy most active and calling for awareness right now is",
  "Active Archetype": "The inner figure most alive and available to draw upon is",
  "Transformation Needed": "The transformation this moment is calling for is named by",
  "Challenge": "The central challenge or what crosses this situation is",
  "Root Cause": "Beneath the surface, at the root of what is unfolding,",
  "Outcome": "Moving toward what is possible — the Outcome position holds",
  "Your Current Archetype": "The role you are currently playing — the pattern most alive in how you move through the world right now — is held by",
  "Shadow from Your Mother": "The shadow your mother carried and passed into the family field — the wound or pattern that came through her — is named by",
  "Shadow from Your Father": "The shadow your father carried and passed into the family field — the wound or pattern that came through him — is named by",
  "Mother's Shadow from Her Mother": "The shadow your maternal grandmother held — what your mother inherited from her own mother — and which still moves through the line, is",
  "Mother's Shadow from Her Father": "The shadow your maternal grandfather held — what your mother inherited from her own father — and which still moves through the line, is",
  "Father's Shadow from His Mother": "The shadow your paternal grandmother held — what your father inherited from his mother — and which still moves through the line, is",
  "Father's Shadow from His Father": "The shadow your paternal grandfather held — what your father inherited from his father — and which still moves through the line, is",
  "Transformation Called For": "The transformation this entire lineage has been moving toward — the quality of change that is available to you now — is named by",
  "Your Potential Archetype": "Who you are capable of becoming when these shadows are met with awareness — your potential archetype — is held by",
};

function getPositionIntro(position: string): string {
  return POSITION_INTROS[position] ?? `In the position of ${position},`;
}

function getCategoryContext(card: TarotCard, position: string): string {
  if (card.category === "shadow") {
    return "This is a Shadow card — it speaks to what has been hidden, suppressed, or not yet brought into conscious awareness.";
  }
  if (card.category === "archetype") {
    return "This is an Archetype card — it points to a universal inner pattern or figure that is particularly alive and active right now.";
  }
  if (card.category === "transformation") {
    return "This is a Transformation card — it names the quality or stage of the change process currently underway.";
  }
  return "";
}

function buildCardNarrative(slot: PositionSlot): string {
  const { card, position, isReversed } = slot;
  if (!card) return "";

  const isPotentialArchetype = position === "Your Potential Archetype";
  const isCurrentArchetype = position === "Your Current Archetype";
  const intro = getPositionIntro(position);

  if (isCurrentArchetype) {
    const lines = [
      `${intro} we have ${card.name}${isReversed ? ", appearing reversed" : ""}.`,
      "",
      "This card reveals your current role in its shadow expression — the unconscious pattern most active in how you have been showing up. The shadow meaning below is the entry point into this reading. The upright potential follows as what becomes available when this shadow is brought into conscious awareness.",
      "",
      "Shadow Expression — Current Pattern:",
      card.reversed,
      "",
      "Archetype Potential — Moving Toward:",
      card.upright,
      "",
      card.advice,
    ];
    return lines.join("\n");
  }

  const meaning = isPotentialArchetype ? card.upright : (isReversed ? card.reversed : card.upright);
  const catContext = isPotentialArchetype
    ? "This is your Potential Archetype — the expression of who you are becoming as the inherited shadows are brought into conscious awareness. This card always points toward what is possible for you."
    : getCategoryContext(card, position);

  const reversedNote = isPotentialArchetype && isReversed
    ? "\nThis card appeared reversed — which speaks not to a block, but to an unfolding. The full expression of this archetype is still emerging in you. The meaning below is your aspiration and growing edge."
    : "";

  const lines = [
    `${intro} we have ${card.name}${(isReversed && !isPotentialArchetype) ? ", appearing reversed" : isPotentialArchetype && isReversed ? ", emerging" : ""}.`,
    "",
    catContext,
    reversedNote,
    "",
    meaning,
    "",
    card.advice,
  ];

  return lines.filter((l) => l !== undefined).join("\n");
}

function buildSynthesis(slots: PositionSlot[], spreadName: string): string {
  const filled = slots.filter((s) => s.card !== null);
  const reversedCount = filled.filter((s) => s.isReversed).length;

  if (spreadName === "Full Transformation") {
    const currentArchetype = slots[0]?.card;
    const motherShadow = slots[1]?.card;
    const fatherShadow = slots[2]?.card;
    const transformation = slots[7]?.card;
    const potentialArchetype = slots[8]?.card;

    const parts: string[] = [];

    parts.push(
      `This reading maps the living field of your ancestral lineage — the shadows passed down through six individuals across two generations, converging in you.`
    );

    if (currentArchetype && potentialArchetype) {
      parts.push(
        `You entered this reading as ${currentArchetype.name} — and specifically, in its shadow expression: ${currentArchetype.reversed} This shadow pattern is the entry point into the lineage work below. The reading closes with ${potentialArchetype.name} as your potential: who you become when these shadows are brought into conscious awareness rather than acted out unconsciously.`
      );
    }

    if (motherShadow || fatherShadow) {
      const parentShadows = [motherShadow, fatherShadow].filter(Boolean).map((c) => c!.name);
      parts.push(
        `The parental shadows — ${parentShadows.join(" and ")} — are the patterns you absorbed most directly, the ones that feel most personal, most familiar, most like "just the way things are." They are often the hardest to see clearly precisely because they are so close.`
      );
    }

    const grandparentShadows = [slots[3], slots[4], slots[5], slots[6]]
      .filter((s) => s?.card)
      .map((s) => s!.card!.name);
    if (grandparentShadows.length > 0) {
      parts.push(
        `Beneath those, the grandparental shadows — ${grandparentShadows.join(", ")} — reveal what your parents themselves inherited and were shaped by, before they could shape you. These are the roots beneath the roots. Recognising them does not require blame; it requires witness.`
      );
    }

    if (transformation) {
      parts.push(
        `The Transformation card — ${transformation.name} — names the quality of change that is available to this entire lineage through you. It is not a task to complete but a direction to move toward: the way the healing wants to move.`
      );
    }

    const shadowReversedCount = filled.filter(
      (s) => s.isReversed && s.position !== "Your Potential Archetype"
    ).length;
    if (shadowReversedCount > 0) {
      parts.push(
        `The reversed ${shadowReversedCount === 1 ? "card" : "cards"} in this reading point to energy that is particularly entrenched, still operating below the surface — an invitation to bring even more compassionate attention to those specific threads.`
      );
    }

    parts.push(
      `The lineage does not end with what was inherited. It continues through what you choose to become conscious of. This reading is an act of that becoming.`
    );

    return parts.join("\n\n");
  }

  const cardNames = filled.map((s) =>
    s.isReversed ? `${s.card!.name} (reversed)` : s.card!.name
  );
  const shadowCount = filled.filter((s) => s.card?.category === "shadow").length;
  const archetypeCount = filled.filter((s) => s.card?.category === "archetype").length;
  const transformCount = filled.filter((s) => s.card?.category === "transformation").length;

  const parts: string[] = [];

  parts.push(
    `Taken together, the cards in this ${spreadName} reading — ${cardNames.join(", ")} — paint a picture of what is most alive and significant right now.`
  );

  if (shadowCount > 0 && archetypeCount > 0) {
    parts.push(
      `The presence of both Shadow and Archetype cards signals a moment of genuine inner work: something that has been hidden is ready to be met by a greater capacity within.`
    );
  } else if (shadowCount > 1) {
    parts.push(
      `The prominence of Shadow energy in this reading suggests that the most powerful work available right now is in bringing what has been hidden into the light of awareness.`
    );
  } else if (archetypeCount > 1) {
    parts.push(
      `Multiple Archetype cards signal a rich field of inner resources available to be consciously drawn upon in this period.`
    );
  }

  if (transformCount > 0) {
    parts.push(
      `The Transformation card${transformCount > 1 ? "s" : ""} in this reading name the quality of change that is underway — not just what needs to happen, but how it is already moving.`
    );
  }

  if (reversedCount > 0) {
    parts.push(
      `The reversed ${reversedCount === 1 ? "card" : "cards"} in this reading ${reversedCount === 1 ? "points" : "point"} to energy that is turned inward, blocked, or expressing in its more shadowed form — an invitation to look more closely at what is not yet flowing freely.`
    );
  }

  parts.push(
    `The invitation of this reading as a whole is to sit with what has been revealed — not to rush toward answers, but to let the wisdom of the cards open the right questions.`
  );

  return parts.join("\n\n");
}

function generateReading(slots: PositionSlot[], spreadName: string): FullReading {
  const filled = slots.filter((s) => s.card !== null) as Required<PositionSlot>[];

  const opening =
    `This reading holds ${filled.length} card${filled.length !== 1 ? "s" : ""} for the ${spreadName} spread. ` +
    `Take a breath. Let what is about to emerge be received openly, without judgment.`;

  const cards: CardReading[] = filled.map((slot) => ({
    position: slot.position,
    card: slot.card,
    isReversed: slot.isReversed,
    narrative: buildCardNarrative(slot),
  }));

  const synthesis = buildSynthesis(slots, spreadName);

  return { opening, cards, synthesis };
}

type FilterMode = "all" | CardCategory;

const FILTER_OPTIONS: { label: string; value: FilterMode; color?: string }[] = [
  { label: "All", value: "all" },
  { label: "Shadow", value: "shadow", color: Colors.shadowPurple },
  { label: "Archetype", value: "archetype", color: Colors.archetypeTeal },
  { label: "Transform", value: "transformation", color: Colors.transformGold },
];

function makeSlots(spread: typeof SPREADS[0]): PositionSlot[] {
  return spread.positions.map((p, i) => ({
    position: p,
    card: null,
    isReversed: false,
    requiredCategory: spread.positionCategories?.[i],
  }));
}

export default function SpreadScreen() {
  const { isPremium } = usePremium();
  const insets = useSafeAreaInsets();
  const [selectedSpread, setSelectedSpread] = useState(SPREADS[0]);
  const [slots, setSlots] = useState<PositionSlot[]>(makeSlots(SPREADS[0]));
  const [showSpreadPicker, setShowSpreadPicker] = useState(false);

  // Card picker
  const [pickingSlotIndex, setPickingSlotIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [cardFilter, setCardFilter] = useState<FilterMode>("all");

  // Card detail view
  const [viewingCard, setViewingCard] = useState<TarotCard | null>(null);

  // Full reading
  const [reading, setReading] = useState<FullReading | null>(null);
  const [viewingReadingCard, setViewingReadingCard] = useState<CardReading | null>(null);
  const [showReportModal, setShowReportModal] = useState(false);

  const topPadding = Platform.OS === "web" ? 67 : 0;
  const bottomPadding = Platform.OS === "web" ? 84 : insets.bottom + 60;

  const allFilled = slots.every((s) => s.card !== null);
  const hasAnyCard = slots.some((s) => s.card !== null);

  const filteredCards = useMemo(() => {
    let cards = allCards;
    const reqCat = pickingSlotIndex !== null ? slots[pickingSlotIndex]?.requiredCategory : undefined;
    if (reqCat) {
      cards = cards.filter((c) => c.category === reqCat);
    } else if (cardFilter !== "all") {
      cards = cards.filter((c) => c.category === cardFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      cards = cards.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.keywords.some((k) => k.toLowerCase().includes(q))
      );
    }
    return cards;
  }, [searchQuery, cardFilter, pickingSlotIndex, slots]);

  const openCardPicker = useCallback((index: number) => {
    setPickingSlotIndex(index);
    setSearchQuery("");
    const req = slots[index]?.requiredCategory;
    setCardFilter(req ?? "all");
  }, [slots]);

  const selectCard = useCallback(
    (card: TarotCard) => {
      if (pickingSlotIndex === null) return;
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setSlots((prev) => prev.map((s, i) => (i === pickingSlotIndex ? { ...s, card } : s)));
      setPickingSlotIndex(null);
    },
    [pickingSlotIndex]
  );

  const removeCard = useCallback((index: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSlots((prev) => prev.map((s, i) => (i === index ? { ...s, card: null, isReversed: false } : s)));
  }, []);

  const toggleReversed = useCallback((index: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSlots((prev) => prev.map((s, i) => (i === index ? { ...s, isReversed: !s.isReversed } : s)));
  }, []);

  const clearAll = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSlots(makeSlots(selectedSpread));
    setReading(null);
  }, [selectedSpread]);

  const handleGenerateReading = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    const r = generateReading(slots, selectedSpread.name);
    setReading(r);
  }, [slots, selectedSpread]);

  if (!isPremium) {
    return (
      <PremiumPaywall
        featureName="Spread Readings"
        featureDescription="Build multi-card spreads, assign cards to each position manually, and generate a full narrative reading to guide your client session."
      />
    );
  }

  return (
    <View style={[styles.container, { paddingTop: topPadding }]}>
      {/* Header */}
      <View style={[styles.topBar, { paddingTop: Platform.OS === "web" ? 0 : insets.top + 12 }]}>
        <View style={styles.topBarRow}>
          <View>
            <Text style={styles.title}>Archetype & Shadow Reading</Text>
            <Text style={styles.subtitle}>Choose cards for each position</Text>
          </View>
          {hasAnyCard && (
            <TouchableOpacity style={styles.clearBtn} onPress={clearAll}>
              <Feather name="refresh-cw" size={14} color={Colors.mutedText} />
              <Text style={styles.clearBtnText}>Clear</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingBottom: bottomPadding + 40 }]}
      >
        {/* Spread selector */}
        <TouchableOpacity style={styles.spreadSelector} onPress={() => setShowSpreadPicker(true)}>
          <View style={styles.spreadSelectorLeft}>
            <Text style={styles.spreadSelectorLabel}>Spread</Text>
            <Text style={styles.spreadSelectorName}>{selectedSpread.name}</Text>
            <Text style={styles.spreadSelectorDesc}>{selectedSpread.description}</Text>
          </View>
          <Feather name="chevron-down" size={18} color={Colors.mutedText} />
        </TouchableOpacity>

        {/* Position slots */}
        <View style={styles.slots}>
          {slots.map((slot, index) => {
            const catInfo = slot.card ? categoryInfo[slot.card.category] : null;
            const reqCatInfo = slot.requiredCategory ? categoryInfo[slot.requiredCategory] : null;

            // Group header for Full Transformation spread
            const groups = selectedSpread.groups;
            const groupForSlot = groups?.find((g) => g.indices[0] === index);

            return (
              <React.Fragment key={index}>
                {groupForSlot && (
                  <View style={styles.groupHeader}>
                    <View style={[styles.groupHeaderLine, { backgroundColor: Colors.separator }]} />
                    <Text style={styles.groupHeaderLabel}>{groupForSlot.label}</Text>
                    <View style={[styles.groupHeaderLine, { backgroundColor: Colors.separator }]} />
                  </View>
                )}
              <View style={styles.slotWrapper}>
                <Text style={styles.slotPositionLabel}>{slot.position}</Text>

                {slot.card ? (
                  <View style={[styles.filledSlot, { borderColor: catInfo!.color + "60" }]}>
                    <TouchableOpacity
                      style={styles.filledSlotMain}
                      onPress={() => setViewingCard(slot.card!)}
                      activeOpacity={0.75}
                    >
                      <View style={styles.filledSlotLeft}>
                        <View style={[styles.slotNumBadge, { backgroundColor: catInfo!.color + "25" }]}>
                          <Text style={[styles.slotNum, { color: catInfo!.color }]}>
                            {slot.card.number}
                          </Text>
                        </View>
                        <View style={styles.filledSlotInfo}>
                          <Text style={styles.filledCardName}>{slot.card.name}</Text>
                          <View style={styles.filledCardMeta}>
                            <View style={[styles.catPill, { backgroundColor: catInfo!.color + "20" }]}>
                              <Text style={[styles.catPillText, { color: catInfo!.color }]}>
                                {slot.card.category}
                              </Text>
                            </View>
                            {slot.isReversed && (
                              <View style={styles.reversedPill}>
                                <Feather name="arrow-down" size={9} color={Colors.accentPink} />
                                <Text style={styles.reversedText}>Reversed</Text>
                              </View>
                            )}
                          </View>
                        </View>
                      </View>
                      <Feather name="chevron-right" size={15} color={Colors.mutedText} />
                    </TouchableOpacity>

                    <View style={styles.slotActions}>
                      <TouchableOpacity style={styles.slotActionBtn} onPress={() => toggleReversed(index)}>
                        <Feather
                          name={slot.isReversed ? "arrow-down" : "arrow-up"}
                          size={13}
                          color={slot.isReversed ? Colors.accentPink : Colors.mutedText}
                        />
                        <Text style={[styles.slotActionText, slot.isReversed && { color: Colors.accentPink }]}>
                          {slot.isReversed ? "Reversed" : "Upright"}
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.slotActionBtn} onPress={() => openCardPicker(index)}>
                        <Feather name="refresh-cw" size={13} color={Colors.mutedText} />
                        <Text style={styles.slotActionText}>Change</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.slotActionBtn} onPress={() => removeCard(index)}>
                        <Feather name="x" size={13} color={Colors.mutedText} />
                        <Text style={styles.slotActionText}>Remove</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ) : (
                  <TouchableOpacity style={styles.emptySlot} onPress={() => openCardPicker(index)} activeOpacity={0.7}>
                    <Feather name="plus-circle" size={20} color={Colors.gold + "90"} />
                    <View style={styles.emptySlotTextGroup}>
                      <Text style={styles.emptySlotText}>Choose a card</Text>
                      {reqCatInfo && (
                        <View style={[styles.reqCatBadge, { backgroundColor: reqCatInfo.color + "20" }]}>
                          <Text style={[styles.reqCatBadgeText, { color: reqCatInfo.color }]}>
                            {slot.requiredCategory} card
                          </Text>
                        </View>
                      )}
                    </View>
                  </TouchableOpacity>
                )}
              </View>
              </React.Fragment>
            );
          })}
        </View>

        {/* Generate reading button */}
        {allFilled && (
          <TouchableOpacity style={styles.generateBtn} onPress={handleGenerateReading} activeOpacity={0.85}>
            <Feather name="book-open" size={20} color={Colors.deepIndigo} />
            <Text style={styles.generateBtnText}>Generate Full Reading</Text>
          </TouchableOpacity>
        )}

        {!allFilled && hasAnyCard && (
          <View style={styles.progressHint}>
            <Feather name="info" size={13} color={Colors.mutedText} />
            <Text style={styles.progressHintText}>
              {slots.filter((s) => s.card === null).length} position{slots.filter((s) => s.card === null).length !== 1 ? "s" : ""} remaining
            </Text>
          </View>
        )}
      </ScrollView>

      {/* ── SPREAD PICKER MODAL ── */}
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
                style={[styles.spreadOption, selectedSpread.name === item.name && styles.spreadOptionSelected]}
                onPress={() => {
                  setSelectedSpread(item);
                  setSlots(makeSlots(item));
                  setReading(null);
                  setShowSpreadPicker(false);
                }}
              >
                <View style={styles.spreadOptionLeft}>
                  <Text style={styles.spreadOptionName}>{item.name}</Text>
                  <Text style={styles.spreadOptionDesc}>{item.description}</Text>
                  <Text style={styles.spreadOptionPositions}>
                    {item.positions.length} card{item.positions.length !== 1 ? "s" : ""} · {item.positions.join(", ")}
                  </Text>
                </View>
                {selectedSpread.name === item.name && <Feather name="check" size={18} color={Colors.gold} />}
              </TouchableOpacity>
            )}
            contentContainerStyle={{ paddingBottom: 40 }}
          />
        </View>
      </Modal>

      {/* ── CARD PICKER MODAL ── */}
      <Modal
        visible={pickingSlotIndex !== null}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setPickingSlotIndex(null)}
      >
        <View style={styles.cardPickerModal}>
          {/* Fixed top section — header + search + filters */}
          <View style={styles.cardPickerTop}>
            <View style={styles.pickerHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.pickerTitle}>Choose Card</Text>
                {pickingSlotIndex !== null && (
                  <Text style={styles.pickerSubtitle}>for: {slots[pickingSlotIndex]?.position}</Text>
                )}
                {pickingSlotIndex !== null && slots[pickingSlotIndex]?.requiredCategory && (() => {
                  const rc = slots[pickingSlotIndex]!.requiredCategory!;
                  const rcInfo = categoryInfo[rc];
                  return (
                    <View style={[styles.pickerCatLock, { backgroundColor: rcInfo.color + "18", borderColor: rcInfo.color + "40" }]}>
                      <Feather name="lock" size={11} color={rcInfo.color} />
                      <Text style={[styles.pickerCatLockText, { color: rcInfo.color }]}>
                        {rc.charAt(0).toUpperCase() + rc.slice(1)} cards only
                      </Text>
                    </View>
                  );
                })()}
              </View>
              <TouchableOpacity onPress={() => setPickingSlotIndex(null)}>
                <Feather name="x" size={20} color={Colors.mutedText} />
              </TouchableOpacity>
            </View>

            <View style={styles.searchRow}>
              <View style={styles.searchBar}>
                <Feather name="search" size={15} color={Colors.mutedText} />
                <TextInput
                  style={styles.searchInput}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  placeholder="Search by name or keyword..."
                  placeholderTextColor={Colors.mutedText}
                  autoCorrect={false}
                  autoCapitalize="none"
                  clearButtonMode="while-editing"
                />
              </View>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterRow}
              style={styles.filterScroll}
            >
              {FILTER_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt.value}
                  style={[
                    styles.filterChip,
                    cardFilter === opt.value && styles.filterChipActive,
                    cardFilter === opt.value && opt.color
                      ? { backgroundColor: opt.color + "22", borderColor: opt.color + "66" }
                      : {},
                  ]}
                  onPress={() => setCardFilter(opt.value)}
                >
                  {opt.color && <View style={[styles.filterDot, { backgroundColor: opt.color }]} />}
                  <Text
                    style={[
                      styles.filterText,
                      cardFilter === opt.value && styles.filterTextActive,
                      cardFilter === opt.value && opt.color ? { color: opt.color } : {},
                    ]}
                  >
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={styles.cardPickerDivider} />
          </View>

          {/* Scrollable card list — takes all remaining space */}
          <FlatList
            style={styles.cardPickerList}
            data={filteredCards}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => {
              const catInfo = categoryInfo[item.category];
              return (
                <TouchableOpacity style={styles.cardPickerItem} onPress={() => selectCard(item)} activeOpacity={0.7}>
                  <View style={[styles.cardPickerBadge, { backgroundColor: catInfo.color + "25" }]}>
                    <Text style={[styles.cardPickerNum, { color: catInfo.color }]}>{item.number}</Text>
                  </View>
                  <View style={styles.cardPickerInfo}>
                    <Text style={styles.cardPickerName}>{item.name}</Text>
                    <Text style={styles.cardPickerKeywords} numberOfLines={1}>{item.keywords.slice(0, 3).join(" · ")}</Text>
                  </View>
                  <View style={[styles.cardPickerDot2, { backgroundColor: catInfo.color }]} />
                </TouchableOpacity>
              );
            }}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 40 }}
            ListEmptyComponent={
              <View style={styles.noResults}>
                <Text style={styles.noResultsText}>No cards match your search</Text>
              </View>
            }
          />
        </View>
      </Modal>

      {/* ── CARD DETAIL MODAL ── */}
      <Modal
        visible={!!viewingCard}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setViewingCard(null)}
      >
        {viewingCard && <CardDetail card={viewingCard} onClose={() => setViewingCard(null)} />}
      </Modal>

      {/* ── FULL READING MODAL ── */}
      <Modal
        visible={!!reading}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => {
          if (viewingReadingCard) {
            setViewingReadingCard(null);
          } else {
            setReading(null);
          }
        }}
      >
        {reading && (
          <View style={styles.readingModal}>
            {/* Reading header */}
            <View style={styles.readingHeader}>
              <View>
                <Text style={styles.readingTitle}>The Reading</Text>
                <Text style={styles.readingSpreadName}>{selectedSpread.name}</Text>
              </View>
              <TouchableOpacity onPress={() => setReading(null)}>
                <Feather name="x" size={20} color={Colors.mutedText} />
              </TouchableOpacity>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.readingScroll}
            >
              {/* Opening */}
              <View style={styles.readingOpening}>
                <View style={styles.readingOrnament}>
                  <Text style={styles.readingOrnamentText}>☽ ◈ ☾</Text>
                </View>
                <Text style={styles.readingOpeningText}>{reading.opening}</Text>
              </View>

              {/* Card readings */}
              {reading.cards.map((cr, index) => {
                const catInfo = categoryInfo[cr.card.category];
                const isPotential = cr.position === "Your Potential Archetype";
                const borderColor = isPotential ? "#2d9e8e" : catInfo.color;
                const pillColor = isPotential ? "#2d9e8e" : catInfo.color;
                const pillLabel = isPotential ? "Potential Archetype" : cr.card.category;
                return (
                  <View key={index} style={[styles.cardReadingBlock, { borderLeftColor: borderColor }]}>
                    {/* Card header */}
                    <View style={styles.cardReadingHeader}>
                      <View style={styles.cardReadingHeaderLeft}>
                        <Text style={styles.cardReadingPosition}>{cr.position}</Text>
                        <View style={styles.cardReadingNameRow}>
                          <Text style={styles.cardReadingName}>{cr.card.name}</Text>
                          {cr.isReversed && (
                            isPotential ? (
                              <View style={[styles.readingReversedBadge, { backgroundColor: "#c9a84c20" }]}>
                                <Feather name="arrow-up" size={10} color="#c9a84c" />
                                <Text style={[styles.readingReversedText, { color: "#c9a84c" }]}>Emerging</Text>
                              </View>
                            ) : (
                              <View style={styles.readingReversedBadge}>
                                <Feather name="arrow-down" size={10} color={Colors.accentPink} />
                                <Text style={styles.readingReversedText}>Reversed</Text>
                              </View>
                            )
                          )}
                        </View>
                        <View style={[styles.cardReadingCatPill, { backgroundColor: pillColor + "20" }]}>
                          <Text style={[styles.cardReadingCatText, { color: pillColor }]}>
                            {pillLabel}
                          </Text>
                        </View>
                      </View>
                      <TouchableOpacity
                        style={styles.cardReadingDetailBtn}
                        onPress={() => setViewingReadingCard(cr)}
                      >
                        <Feather name="maximize-2" size={14} color={Colors.mutedText} />
                        <Text style={styles.cardReadingDetailBtnText}>Full view</Text>
                      </TouchableOpacity>
                    </View>

                    {/* Narrative */}
                    <Text style={styles.cardReadingNarrative}>{cr.narrative}</Text>
                  </View>
                );
              })}

              {/* Synthesis */}
              <View style={styles.synthesisBlock}>
                <View style={styles.synthesisHeader}>
                  <Feather name="layers" size={16} color={Colors.gold} />
                  <Text style={styles.synthesisTitle}>The Reading as a Whole</Text>
                </View>
                <Text style={styles.synthesisText}>{reading.synthesis}</Text>
              </View>

              <View style={styles.readingFooter}>
                <Text style={styles.readingFooterOrnament}>☽ ◈ ☾</Text>
              </View>

              {/* Export Report Button */}
              <TouchableOpacity
                style={styles.exportReportBtn}
                onPress={() => setShowReportModal(true)}
                activeOpacity={0.85}
              >
                <Feather name="file-text" size={16} color={Colors.gold} />
                <Text style={styles.exportReportBtnText}>Export Client Report</Text>
              </TouchableOpacity>
            </ScrollView>

            {/* Client Report Modal overlaid on reading */}
            <ClientReportModal
              visible={showReportModal}
              reading={reading}
              spreadName={selectedSpread.name}
              onClose={() => setShowReportModal(false)}
            />

            {/* Full card detail overlay — rendered inside reading modal so it works on web */}
            {viewingReadingCard && (
              <View style={styles.cardDetailOverlay}>
                <CardDetail
                  card={viewingReadingCard.card}
                  onClose={() => setViewingReadingCard(null)}
                />
              </View>
            )}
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
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
  },
  topBarRow: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between" },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  subtitle: { fontSize: 12, color: Colors.mutedText, marginTop: 2 },
  clearBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    backgroundColor: Colors.cardBg,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  clearBtnText: { fontSize: 13, color: Colors.mutedText, fontWeight: "500" },
  scroll: { padding: 16, gap: 12 },

  spreadSelector: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.cardBg,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: 4,
  },
  spreadSelectorLeft: { flex: 1, gap: 2 },
  spreadSelectorLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.mutedText,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 2,
  },
  spreadSelectorName: { fontSize: 17, fontWeight: "600", color: Colors.white },
  spreadSelectorDesc: { fontSize: 13, color: Colors.mutedText, marginTop: 2 },

  slots: { gap: 10 },
  slotWrapper: { gap: 6 },
  slotPositionLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: Colors.gold,
    letterSpacing: 1,
    textTransform: "uppercase",
    paddingLeft: 2,
  },
  emptySlot: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: Colors.cardBg,
    borderRadius: 14,
    padding: 18,
    borderWidth: 1.5,
    borderColor: Colors.cardBorder,
    borderStyle: "dashed",
  },
  emptySlotText: { fontSize: 15, color: Colors.mutedText, fontWeight: "500" },
  emptySlotTextGroup: { flex: 1, gap: 4 },
  reqCatBadge: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  reqCatBadgeText: { fontSize: 11, fontWeight: "600", textTransform: "capitalize" },
  groupHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 6,
    marginBottom: 2,
  },
  groupHeaderLine: { flex: 1, height: 1 },
  groupHeaderLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: Colors.gold,
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  pickerCatLock: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    alignSelf: "flex-start",
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
  },
  pickerCatLockText: { fontSize: 12, fontWeight: "600", textTransform: "capitalize" },
  filledSlot: {
    backgroundColor: Colors.cardBg,
    borderRadius: 14,
    borderWidth: 1.5,
    overflow: "hidden",
  },
  filledSlotMain: { flexDirection: "row", alignItems: "center", padding: 14 },
  filledSlotLeft: { flex: 1, flexDirection: "row", alignItems: "center", gap: 12 },
  slotNumBadge: { width: 36, height: 36, borderRadius: 9, alignItems: "center", justifyContent: "center" },
  slotNum: { fontSize: 13, fontWeight: "700", fontFamily: Platform.OS === "ios" ? "Georgia" : "serif" },
  filledSlotInfo: { flex: 1 },
  filledCardName: { fontSize: 15, fontWeight: "600", color: Colors.white },
  filledCardMeta: { flexDirection: "row", gap: 6, marginTop: 4, alignItems: "center" },
  catPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  catPillText: { fontSize: 11, fontWeight: "600", textTransform: "capitalize" },
  reversedPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    backgroundColor: Colors.accentPink + "20",
  },
  reversedText: { fontSize: 11, fontWeight: "600", color: Colors.accentPink },
  slotActions: { flexDirection: "row", borderTopWidth: 1, borderTopColor: Colors.separator },
  slotActionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingVertical: 10,
  },
  slotActionText: { fontSize: 12, color: Colors.mutedText, fontWeight: "500" },

  generateBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: Colors.gold,
    borderRadius: 16,
    paddingVertical: 18,
    marginTop: 8,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  generateBtnText: { fontSize: 17, fontWeight: "700", color: Colors.deepIndigo },

  progressHint: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    justifyContent: "center",
    marginTop: 4,
  },
  progressHintText: { fontSize: 13, color: Colors.mutedText },

  // Modals shared
  pickerModal: { flex: 1, backgroundColor: Colors.deepIndigo },
  cardPickerModal: { flex: 1, backgroundColor: Colors.deepIndigo, flexDirection: "column" },
  cardPickerTop: { flexShrink: 0 },
  cardPickerDivider: {
    height: 1,
    backgroundColor: Colors.separator,
    marginTop: 2,
  },
  cardPickerList: { flex: 1 },
  pickerHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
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
  pickerSubtitle: { fontSize: 13, color: Colors.gold, marginTop: 3 },
  searchRow: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 10 },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: Colors.cardBg,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  searchInput: { flex: 1, fontSize: 15, color: Colors.offWhite, padding: 0 },
  filterScroll: { height: 48, flexGrow: 0 },
  filterRow: { flexDirection: "row", paddingHorizontal: 16, gap: 8, alignItems: "center" },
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
  filterDot: { width: 6, height: 6, borderRadius: 3 },
  filterText: { fontSize: 13, fontWeight: "500", color: Colors.mutedText },
  filterTextActive: { color: Colors.white, fontWeight: "600" },
  cardPickerItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
    gap: 12,
  },
  cardPickerBadge: { width: 38, height: 38, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  cardPickerNum: { fontSize: 14, fontWeight: "700", fontFamily: Platform.OS === "ios" ? "Georgia" : "serif" },
  cardPickerInfo: { flex: 1 },
  cardPickerName: { fontSize: 15, fontWeight: "600", color: Colors.offWhite },
  cardPickerKeywords: { fontSize: 12, color: Colors.mutedText, marginTop: 2 },
  cardPickerDot: { width: 6, height: 6, borderRadius: 3 },
  cardPickerDot2: { width: 6, height: 6, borderRadius: 3 },
  noResults: { alignItems: "center", paddingTop: 40 },
  noResultsText: { fontSize: 15, color: Colors.mutedText },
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
  spreadOptionSelected: { borderColor: Colors.gold + "80", backgroundColor: Colors.gold + "10" },
  spreadOptionLeft: { flex: 1, gap: 2 },
  spreadOptionName: { fontSize: 16, fontWeight: "600", color: Colors.white },
  spreadOptionDesc: { fontSize: 13, color: Colors.mutedText, marginTop: 2 },
  spreadOptionPositions: { fontSize: 11, color: Colors.mutedText, marginTop: 4 },

  // ── Full Reading Modal ──
  readingModal: { flex: 1, backgroundColor: Colors.deepIndigo },
  readingHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
  },
  readingTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  readingSpreadName: { fontSize: 13, color: Colors.gold, marginTop: 3 },
  readingScroll: { padding: 20, gap: 24 },

  readingOpening: { alignItems: "center", gap: 14 },
  readingOrnament: { marginBottom: 4 },
  readingOrnamentText: {
    fontSize: 18,
    color: Colors.gold,
    letterSpacing: 4,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  readingOpeningText: {
    fontSize: 15,
    color: Colors.mutedText,
    textAlign: "center",
    lineHeight: 24,
    fontStyle: "italic",
  },

  cardReadingBlock: {
    backgroundColor: Colors.cardBg,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderLeftWidth: 4,
    gap: 14,
  },
  cardReadingHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
  },
  cardReadingHeaderLeft: { flex: 1, gap: 6 },
  cardReadingPosition: {
    fontSize: 11,
    fontWeight: "700",
    color: Colors.gold,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  cardReadingNameRow: { flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" },
  cardReadingName: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  readingReversedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.accentPink + "20",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  readingReversedText: { fontSize: 11, fontWeight: "600", color: Colors.accentPink },
  cardReadingCatPill: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  cardReadingCatText: { fontSize: 11, fontWeight: "600", textTransform: "capitalize" },
  cardReadingDetailBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: Colors.separator,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
    marginTop: 2,
  },
  cardReadingDetailBtnText: { fontSize: 12, color: Colors.mutedText, fontWeight: "500" },
  cardReadingNarrative: {
    fontSize: 15,
    color: Colors.offWhite,
    lineHeight: 26,
  },

  synthesisBlock: {
    backgroundColor: Colors.gold + "12",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.gold + "30",
    gap: 12,
  },
  synthesisHeader: { flexDirection: "row", alignItems: "center", gap: 10 },
  synthesisTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.gold,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  synthesisText: { fontSize: 15, color: Colors.offWhite, lineHeight: 26 },

  readingFooter: { alignItems: "center", paddingVertical: 10 },
  exportReportBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginHorizontal: 4,
    marginBottom: 24,
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: Colors.gold + "50",
    backgroundColor: Colors.gold + "10",
  },
  exportReportBtnText: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.gold,
  },
  readingFooterOrnament: {
    fontSize: 16,
    color: Colors.gold + "60",
    letterSpacing: 4,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  cardDetailOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.deepIndigo,
  },
});
