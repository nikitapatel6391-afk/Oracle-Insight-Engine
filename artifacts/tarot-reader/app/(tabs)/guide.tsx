import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import Colors from "@/constants/colors";

interface Section {
  title: string;
  icon: keyof typeof Feather.glyphMap;
  content: { heading?: string; body: string }[];
}

const GUIDE_SECTIONS: Section[] = [
  {
    title: "How to Use This Deck",
    icon: "book-open",
    content: [
      {
        heading: "Three Types of Cards",
        body: "This oracle contains three distinct decks working together:\n\n• Shadow Cards (44) — Illuminate the hidden, unconscious, or suppressed parts of the psyche. They reveal what has been denied, projected, or wounded.\n\n• Archetype Cards (44) — Represent universal patterns of the human experience. They show which inner figures or potentials are most active in your client's life.\n\n• Transformation Cards (12) — Name the stage or process of change currently underway. They describe the quality of the journey, not its contents."
      },
      {
        heading: "Setting the Space",
        body: "Before beginning a session, take a moment to ground yourself and your client. A brief breath, an intention, or a moment of stillness transforms a reading from information-gathering into genuine inner work. The quality of presence you bring will determine the quality of what emerges."
      },
      {
        heading: "Holding the Cards",
        body: "Invite your client to hold the three decks separately or together and bring their question to mind — not always a specific question, but an openness to what needs to be seen. The cards do not predict the future; they illuminate the present and reveal what is already known at a deeper level."
      },
      {
        heading: "Upright vs. Reversed",
        body: "Upright cards speak to the active, conscious, or currently dominant expression of that energy. Reversed cards suggest the energy is blocked, turned inward, in shadow, or expressing in its wounded form. Neither is better or worse — both carry essential medicine."
      }
    ]
  },
  {
    title: "Reading Shadow Cards",
    icon: "moon",
    content: [
      {
        heading: "Approaching the Shadow with Care",
        body: "Shadow cards can evoke strong reactions. When a client is surprised or resistant to a shadow card, that reaction is itself meaningful. Resistance often marks the very wound that needs tending. Create safety before inviting depth."
      },
      {
        heading: "The Shadow Is Not the Enemy",
        body: "Carl Jung taught that the shadow contains not only what we fear and reject — but also unlived potential, suppressed gifts, and disowned power. Every shadow card contains a hidden gift in its wound. Always help the client look for both the wound AND what the shadow is protecting."
      },
      {
        heading: "Key Questions for Shadow Work",
        body: "When a shadow card appears, invite reflection with questions like:\n\n• 'Where does this feel familiar?'\n• 'When did you first learn this pattern?'\n• 'What would this shadow need to feel safe enough to transform?'\n• 'What gift might be hidden inside this wound?'\n• 'Where do you see this shadow showing up most powerfully in your life right now?'"
      },
      {
        heading: "Shadow as Projection",
        body: "What we cannot accept in ourselves, we project onto others. When a client speaks with intense charge about another person's behaviour, gently explore whether the very quality they're rejecting in another might live — in some form — within themselves. This is delicate work and requires trust."
      },
      {
        heading: "The Light Side of Every Shadow",
        body: "Every shadow has a gift:\n• The Saboteur → discernment and protection\n• The Victim → sensitivity and the call to reclaim power\n• The Manipulator → strategic intelligence and knowing what you want\n• The Perfectionist → high standards and care for quality\n• The Pleaser → empathy and attunement\n\nHelp the client find the gold in the wound."
      }
    ]
  },
  {
    title: "Reading Archetype Cards",
    icon: "star",
    content: [
      {
        heading: "Archetypes as Inner Figures",
        body: "Archetypes are not personalities your client has or doesn't have — they are potentials that everyone carries. An archetype card reveals which inner figure is most active, most needed, or most suppressed right now. Every client has access to every archetype."
      },
      {
        heading: "Archetype in Its Light vs. Shadow",
        body: "Every archetype can express in its highest form (the light) or its wounded form (the shadow). A reversed archetype card often points to the shadow expression — the Caregiver as Martyr, the Hero as Tyrant, the Sage as Detached Intellectual. Help the client identify where they are on the spectrum."
      },
      {
        heading: "Summoning the Archetype",
        body: "One of the most powerful uses of an archetype card is as an invitation: 'If the Warrior were fully active in you right now, what would they do? What would the Sage advise? How would the Creator approach this?' Archetypes can be consciously invoked as inner resources."
      }
    ]
  },
  {
    title: "Reading Transformation Cards",
    icon: "zap",
    content: [
      {
        heading: "Naming the Stage",
        body: "Transformation cards don't reveal what is happening in a person's life — they name the quality or stage of the change process they are in. They are diagnostic cards that tell a practitioner: 'This person is in the Descent' or 'This person is ready for Liberation.' Once you name the stage, the work becomes clear."
      },
      {
        heading: "The Transformation Journey",
        body: "The 12 transformation cards follow the arc of deep inner change:\n\n1. Awareness — witnessing what is truly happening\n2. Acceptance — releasing resistance to reality\n3. Responsibility — claiming your power to respond\n4. Forgiveness — releasing yourself from the past\n5. Courage — moving forward despite fear\n6. Boundaries — reclaiming where you end and begin\n7. Compassion — meeting suffering with tenderness\n8. Trust — releasing control to something wiser\n9. Integration — welcoming all parts of the self\n10. Authenticity — dropping the performance, being real\n11. Liberation — breaking free from what kept you small\n12. Awakening — the permanent, irreversible shift"
      },
      {
        heading: "Meeting the Client Where They Are",
        body: "Some clients are in early stages (Awareness, Acceptance, Responsibility) and need to be met with gentleness and permission to not yet know. Others are further along (Integration, Liberation, Awakening) and are ready for deeper challenges. The transformation card orients your approach to the session."
      }
    ]
  },
  {
    title: "Suggested Spreads",
    icon: "grid",
    content: [
      {
        heading: "Single Card — Daily Clarity",
        body: "One card drawn to answer: 'What is most important for me to see or work with today?' Best used at the start of a session to orient the reading, or as a daily personal practice."
      },
      {
        heading: "Shadow · Archetype · Transformation",
        body: "The signature three-card spread for this deck:\n\nPosition 1 (Shadow): What shadow energy is most active or needs attention?\nPosition 2 (Archetype): Which inner figure is being called forward?\nPosition 3 (Transformation): What stage of change is underway?\n\nDraw one card from each deck. This spread creates a complete picture of the client's inner landscape."
      },
      {
        heading: "Past · Present · Future",
        body: "A classic three-card spread showing the journey:\n\nPosition 1 (Past): What brought you to this moment? What shadow or pattern is releasing?\nPosition 2 (Present): What is most active and alive right now?\nPosition 3 (Future): What is emerging? What is possible?\n\nThis spread works beautifully with any mix of card types."
      },
      {
        heading: "The Shadow Integration Spread",
        body: "A deeper five-card spread for shadow work:\n\nPosition 1: The Shadow (what is hidden or denied)\nPosition 2: The Origin (where this pattern likely began)\nPosition 3: The Gift (what medicine is inside this wound)\nPosition 4: The Archetype (which inner resource can help)\nPosition 5: The Path Forward (what transformation is needed)\n\nBest used when a client is ready for deep shadow work."
      },
      {
        heading: "Relationship Spread",
        body: "A four-card spread for relationship dynamics:\n\nPosition 1: Your energy in this relationship\nPosition 2: What you're projecting or triggering\nPosition 3: The other person's energy (as you experience it)\nPosition 4: What this relationship is calling you to transform in yourself"
      }
    ]
  }
];

function AccordionSection({ section }: { section: Section }) {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.accordionWrapper}>
      <TouchableOpacity
        style={[styles.accordionHeader, open && styles.accordionHeaderOpen]}
        onPress={() => setOpen((v) => !v)}
        activeOpacity={0.75}
      >
        <View style={styles.accordionHeaderLeft}>
          <View style={styles.accordionIcon}>
            <Feather name={section.icon} size={16} color={Colors.gold} />
          </View>
          <Text style={styles.accordionTitle}>{section.title}</Text>
        </View>
        <Feather
          name={open ? "chevron-up" : "chevron-down"}
          size={16}
          color={Colors.mutedText}
        />
      </TouchableOpacity>

      {open && (
        <View style={styles.accordionBody}>
          {section.content.map((item, i) => (
            <View key={i} style={styles.contentBlock}>
              {item.heading && (
                <Text style={styles.contentHeading}>{item.heading}</Text>
              )}
              <Text style={styles.contentBody}>{item.body}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

export default function GuideScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : 0;
  const bottomPadding = Platform.OS === "web" ? 84 : 0;

  return (
    <View style={[styles.container, { paddingTop: topPadding }]}>
      <View style={[styles.topBar, { paddingTop: Platform.OS === "web" ? 0 : insets.top + 12 }]}>
        <Text style={styles.title}>Archetype & Shadow Guide</Text>
        <Text style={styles.subtitle}>Archetype & Shadow Oracle Cards quick reference</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingBottom: bottomPadding + 20 }]}
      >
        <View style={styles.intro}>
          <Text style={styles.introText}>
            This is your session companion — a quick reference to the principles, approaches, and spreads from the Archetype & Shadow Oracle guidebook. Tap any section to expand it.
          </Text>
        </View>

        <View style={styles.cardTypes}>
          {[
            { label: "44 Shadow", color: Colors.shadowPurple, sub: "hidden wounds & gifts" },
            { label: "44 Archetype", color: Colors.archetypeTeal, sub: "universal inner figures" },
            { label: "12 Transform", color: Colors.transformGold, sub: "stages of change" },
          ].map((ct) => (
            <View key={ct.label} style={[styles.cardTypeChip, { borderColor: ct.color + "50", backgroundColor: ct.color + "15" }]}>
              <Text style={[styles.cardTypeLabel, { color: ct.color }]}>{ct.label}</Text>
              <Text style={styles.cardTypeSub}>{ct.sub}</Text>
            </View>
          ))}
        </View>

        {GUIDE_SECTIONS.map((section) => (
          <AccordionSection key={section.title} section={section} />
        ))}
      </ScrollView>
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
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  subtitle: { fontSize: 12, color: Colors.mutedText, marginTop: 2 },
  scroll: { padding: 16, gap: 10 },

  intro: {
    backgroundColor: Colors.cardBg,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: 4,
  },
  introText: {
    fontSize: 14,
    color: Colors.mutedText,
    lineHeight: 22,
  },

  cardTypes: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 4,
  },
  cardTypeChip: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    padding: 10,
    alignItems: "center",
    gap: 3,
  },
  cardTypeLabel: { fontSize: 12, fontWeight: "700" },
  cardTypeSub: { fontSize: 10, color: Colors.mutedText, textAlign: "center" },

  accordionWrapper: {
    backgroundColor: Colors.cardBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    overflow: "hidden",
  },
  accordionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  accordionHeaderOpen: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
  },
  accordionHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  accordionIcon: {
    width: 32,
    height: 32,
    borderRadius: 9,
    backgroundColor: Colors.gold + "15",
    alignItems: "center",
    justifyContent: "center",
  },
  accordionTitle: { fontSize: 15, fontWeight: "600", color: Colors.white, flex: 1 },
  accordionBody: { padding: 16, gap: 16 },

  contentBlock: { gap: 6 },
  contentHeading: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.gold,
    letterSpacing: 0.3,
  },
  contentBody: {
    fontSize: 14,
    color: Colors.offWhite,
    lineHeight: 23,
  },
});
