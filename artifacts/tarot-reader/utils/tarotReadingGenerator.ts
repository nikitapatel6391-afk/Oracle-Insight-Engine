import { ClassicCard } from "@/data/tarotClassicCards";

export type SpreadType = "yes-no" | "past-present-future" | "celtic-cross" | "relationship";

export interface DrawnCard {
  card: ClassicCard;
  reversed: boolean;
}

export interface SpreadPosition {
  id: string;
  label: string;
  description: string;
  groupLabel?: string;
}

export const SPREADS: Record<SpreadType, { name: string; description: string; positions: SpreadPosition[] }> = {
  "yes-no": {
    name: "Yes & No",
    description: "Draw a single card for a direct answer to your question.",
    positions: [
      { id: "0", label: "Your Answer", description: "The card that speaks directly to your question" },
    ],
  },
  "past-present-future": {
    name: "Past · Present · Future",
    description: "Explore the timeline of your situation across three key moments.",
    positions: [
      { id: "0", label: "Past", description: "What has shaped and led to this moment", groupLabel: "Timeline" },
      { id: "1", label: "Present", description: "The energy and truth of right now", groupLabel: "Timeline" },
      { id: "2", label: "Future", description: "Where current energy is taking you", groupLabel: "Timeline" },
    ],
  },
  relationship: {
    name: "Relationship Spread",
    description: "Illuminate the dynamics, challenges, and potential of a relationship.",
    positions: [
      { id: "0", label: "You", description: "How you are showing up in this relationship", groupLabel: "The People" },
      { id: "1", label: "Them", description: "How they are showing up in this relationship", groupLabel: "The People" },
      { id: "2", label: "The Bond", description: "The nature of the connection between you", groupLabel: "The Dynamic" },
      { id: "3", label: "The Challenge", description: "What is blocking or testing the relationship", groupLabel: "The Dynamic" },
      { id: "4", label: "What Supports You", description: "The energy that helps this relationship thrive", groupLabel: "Moving Forward" },
      { id: "5", label: "Future Potential", description: "Where this relationship is heading", groupLabel: "Moving Forward" },
    ],
  },
  "celtic-cross": {
    name: "Celtic Cross",
    description: "A 10-card deep dive into any situation — the classic comprehensive spread.",
    positions: [
      { id: "0", label: "Present Situation", description: "The heart of your current circumstance", groupLabel: "The Cross" },
      { id: "1", label: "The Challenge", description: "What crosses or complicates the present", groupLabel: "The Cross" },
      { id: "2", label: "The Foundation", description: "Root causes and unconscious influences", groupLabel: "The Cross" },
      { id: "3", label: "The Recent Past", description: "Energies that are just leaving your life", groupLabel: "The Cross" },
      { id: "4", label: "Possible Outcome", description: "The highest potential if current energy continues", groupLabel: "The Cross" },
      { id: "5", label: "Near Future", description: "What is approaching in the coming weeks", groupLabel: "The Cross" },
      { id: "6", label: "Your Attitude", description: "How you see yourself in this situation", groupLabel: "The Staff" },
      { id: "7", label: "External Influences", description: "People and forces acting upon you", groupLabel: "The Staff" },
      { id: "8", label: "Hopes & Fears", description: "Your deepest hopes and hidden fears", groupLabel: "The Staff" },
      { id: "9", label: "Outcome", description: "The final outcome if the current path continues", groupLabel: "The Staff" },
    ],
  },
};

function cardLine(drawn: DrawnCard): string {
  return `${drawn.card.name} (${drawn.reversed ? "Reversed" : "Upright"})`;
}

function cardMeaning(drawn: DrawnCard): string {
  return drawn.reversed ? drawn.card.reversed : drawn.card.upright;
}

// ── Yes & No ──────────────────────────────────────────────────────────────────
function generateYesNoReading(drawn: DrawnCard): string {
  const isUpright = !drawn.reversed;
  const isMajor = drawn.card.suit === "major";

  let answer: string;
  let confidence: string;

  if (isUpright) {
    answer = "Yes";
    confidence = isMajor
      ? "This is a strong, clear yes — a Major Arcana card upright carries significant weight."
      : "This leans toward yes, though the energy of the Minor Arcana suggests the outcome depends on your continued action and intention.";
  } else {
    answer = "No — or Not Yet";
    confidence = isMajor
      ? "This is a clear no or a significant block — a Major Arcana card reversed is a powerful signal to pause."
      : "This leans toward no, or suggests that timing or circumstances are not yet aligned. The door may open later.";
  }

  return `Your Answer: ${answer}\n\n${confidence}\n\nThe card drawn is ${cardLine(drawn)} — ${cardMeaning(drawn)}\n\nKeywords present in this reading: ${drawn.card.keywords.join(", ")}.\n\nTake a moment to sit with this answer. Does it confirm something you already sensed? Often, the yes or no matters less than the insight the card brings about why the situation is unfolding as it is.`;
}

// ── Past Present Future ────────────────────────────────────────────────────────
function generatePPFReading(cards: DrawnCard[]): string {
  const [past, present, future] = cards;
  const positions = SPREADS["past-present-future"].positions;

  const sections = cards.map((drawn, i) => {
    return `${positions[i].label.toUpperCase()} — ${cardLine(drawn)}\n${cardMeaning(drawn)}`;
  });

  const synthesis = buildPPFSynthesis(past, present, future);

  return sections.join("\n\n") + "\n\n──────────────────\nTHE STORY\n──────────────────\n\n" + synthesis;
}

function buildPPFSynthesis(past: DrawnCard, present: DrawnCard, future: DrawnCard): string {
  return `This three-card reading tells a coherent story across time. In the past, ${cardLine(past)} set the stage — ${cardMeaning(past)} This energy formed the bedrock of where you stand today.\n\nIn the present, ${cardLine(present)} is the active current you are navigating. ${cardMeaning(present)} This is the pivotal moment, the living centre of your reading.\n\nLooking ahead, ${cardLine(future)} offers a glimpse of where this path leads. ${cardMeaning(future)}\n\nTaken together, these three cards show a movement from ${past.card.keywords[0]} through ${present.card.keywords[0]} toward ${future.card.keywords[0]}. Notice the thread that runs through all three positions — the invitation here is to understand how the past has shaped the present, and how the choices you make now are already writing the future.`;
}

// ── Relationship ───────────────────────────────────────────────────────────────
function generateRelationshipReading(cards: DrawnCard[]): string {
  const positions = SPREADS.relationship.positions;
  const sections = cards.map((drawn, i) => {
    return `${positions[i].label.toUpperCase()} — ${cardLine(drawn)}\n${cardMeaning(drawn)}`;
  });

  const [you, them, bond, challenge, support, potential] = cards;
  const synthesis = `This relationship reading reveals a nuanced and layered dynamic. You are showing up as ${cardLine(you)} — ${you.card.keywords.slice(0, 2).join(" and ")} — while they are bringing the energy of ${cardLine(them)}, characterised by ${them.card.keywords.slice(0, 2).join(" and ")}.\n\nThe bond between you, ${cardLine(bond)}, speaks to the essential nature of this connection — ${cardMeaning(bond)}\n\nThe challenge, ${cardLine(challenge)}, is the friction point that this relationship must navigate. ${cardMeaning(challenge)} Acknowledging this honestly, rather than avoiding it, is what allows the relationship to deepen.\n\nWhat supports this connection is ${cardLine(support)}: ${cardMeaning(support)} Lean into this energy deliberately.\n\nThe future potential, ${cardLine(potential)}, offers a vision of where this relationship can go when both parties are operating from their best selves. ${cardMeaning(potential)}\n\nThe most important insight here is the interplay between what you each bring and what the bond itself asks of you both.`;

  return sections.join("\n\n") + "\n\n──────────────────\nTHE STORY\n──────────────────\n\n" + synthesis;
}

// ── Celtic Cross ───────────────────────────────────────────────────────────────
function generateCelticCrossReading(cards: DrawnCard[]): string {
  const positions = SPREADS["celtic-cross"].positions;
  const sections = cards.map((drawn, i) => {
    return `${positions[i].label.toUpperCase()} — ${cardLine(drawn)}\n${cardMeaning(drawn)}`;
  });

  const [present, challenge, foundation, recentPast, possibleOutcome, nearFuture, attitude, external, hopesAndFears, outcome] = cards;

  const synthesis = `This Celtic Cross reading offers a comprehensive view of your situation in its full complexity.\n\nAt the centre, ${cardLine(present)} defines the current moment, while ${cardLine(challenge)} identifies the primary friction — the force that either supports or complicates what sits at the heart of things.\n\nThe foundation, ${cardLine(foundation)}, reveals the deeper roots: ${cardMeaning(foundation)} This root energy colours everything above it.\n\nFrom the recent past, ${cardLine(recentPast)} has just moved through your life, leaving its residue. Meanwhile, ${cardLine(nearFuture)} is approaching — prepare yourself accordingly.\n\nLooking upward, ${cardLine(possibleOutcome)} represents the highest trajectory if current energies are well-directed. It is an aspiration, not a guarantee.\n\nIn the staff, we see your inner landscape: your attitude (${cardLine(attitude)}) reveals how you are perceiving this situation, while external forces (${cardLine(external)}) are shaping the context around you. Your hopes and fears (${cardLine(hopesAndFears)}) show what you most long for and what quietly terrifies you — often these are the same thing.\n\nFinally, the outcome card, ${cardLine(outcome)}, speaks to the most likely resolution if nothing fundamentally changes. ${cardMeaning(outcome)}\n\nThe arc of this reading moves from ${present.card.keywords[0]} at its core, through the resistance of ${challenge.card.keywords[0]}, and into the possibility of ${outcome.card.keywords[0]}. The Celtic Cross always reveals more than a single answer — it reveals the entire ecosystem of your situation.`;

  return sections.join("\n\n") + "\n\n──────────────────\nTHE STORY\n──────────────────\n\n" + synthesis;
}

// ── Main entry point ───────────────────────────────────────────────────────────
export function generateTarotReading(
  spreadType: SpreadType,
  cards: DrawnCard[]
): string {
  switch (spreadType) {
    case "yes-no":
      return generateYesNoReading(cards[0]);
    case "past-present-future":
      return generatePPFReading(cards);
    case "relationship":
      return generateRelationshipReading(cards);
    case "celtic-cross":
      return generateCelticCrossReading(cards);
    default:
      return "";
  }
}

// ── Client report HTML for traditional tarot ──────────────────────────────────
export function generateTarotClientReportHTML(
  spreadType: SpreadType,
  cards: DrawnCard[],
  narrative: string,
  clientName: string,
  clientEmail: string,
): string {
  const spread = SPREADS[spreadType];
  const positions = spread.positions;
  const date = new Date().toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });

  const cardSections = cards
    .map((drawn, i) => {
      const pos = positions[i];
      return `
        <div class="card-section">
          <div class="position-label">${pos.label}</div>
          <div class="card-name">${drawn.card.name} <span class="orientation">${drawn.reversed ? "Reversed" : "Upright"}</span></div>
          <div class="keywords">${drawn.card.keywords.join("  ·  ")}</div>
          <p class="imagery">${drawn.card.imagery}</p>
          <p class="meaning">${drawn.reversed ? drawn.card.reversed : drawn.card.upright}</p>
        </div>
      `;
    })
    .join("");

  const narrativeHtml = narrative
    .split("\n")
    .filter((l) => l.trim())
    .map((l) =>
      l.startsWith("──") ? `<div class="section-divider">${l.replace(/─/g, "").trim()}</div>` : `<p>${l}</p>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${clientName} — ${spread.name} Reading</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Georgia, serif; background: #0d0a1e; color: #e8e0d5; line-height: 1.7; }
  .cover { background: linear-gradient(160deg, #1a1035 0%, #0d0a1e 60%); padding: 60px 40px; border-bottom: 1px solid #f5c842; min-height: 220px; }
  .cover-title { font-size: 28px; color: #f5c842; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 8px; }
  .cover-sub { font-size: 14px; color: #b8a9c9; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 24px; }
  .cover-client { font-size: 22px; color: #e8e0d5; margin-bottom: 4px; }
  .cover-meta { font-size: 13px; color: #7c6e8a; }
  .body { padding: 40px; max-width: 760px; margin: 0 auto; }
  .intro { background: #1a1035; border-left: 3px solid #f5c842; padding: 16px 20px; margin-bottom: 36px; border-radius: 4px; font-size: 14px; color: #b8a9c9; }
  .card-section { background: #120d28; border: 1px solid #2a2048; border-radius: 10px; padding: 24px; margin-bottom: 20px; }
  .position-label { font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #f5c842; margin-bottom: 6px; }
  .card-name { font-size: 20px; color: #e8e0d5; margin-bottom: 6px; }
  .orientation { font-size: 13px; color: #7c6e8a; font-style: italic; }
  .keywords { font-size: 12px; color: #8b6be8; letter-spacing: 1px; margin-bottom: 10px; text-transform: uppercase; }
  .imagery { font-size: 13px; color: #6d5e8a; line-height: 1.7; font-style: italic; border-left: 2px solid #2a2048; padding-left: 12px; margin-bottom: 12px; }
  .meaning { font-size: 15px; color: #b8a9c9; line-height: 1.75; }
  .narrative { margin-top: 40px; border-top: 1px solid #2a2048; padding-top: 32px; }
  .narrative h2 { font-size: 16px; letter-spacing: 2px; text-transform: uppercase; color: #f5c842; margin-bottom: 20px; }
  .narrative p { font-size: 15px; color: #b8a9c9; line-height: 1.8; margin-bottom: 16px; }
  .section-divider { font-size: 13px; letter-spacing: 3px; text-transform: uppercase; color: #f5c842; margin: 28px 0 16px; border-top: 1px solid #2a2048; padding-top: 16px; }
  .footer { text-align: center; padding: 40px; font-size: 12px; color: #3d3455; border-top: 1px solid #1e1a35; margin-top: 40px; }
</style>
</head>
<body>
<div class="cover">
  <div class="cover-title">Tarot Reading</div>
  <div class="cover-sub">${spread.name}</div>
  <div class="cover-client">${clientName}</div>
  <div class="cover-meta">${clientEmail ? clientEmail + "  ·  " : ""}${date}</div>
</div>
<div class="body">
  <div class="intro">${spread.description}</div>
  ${cardSections}
  <div class="narrative">
    <h2>The Reading — A Connected Story</h2>
    ${narrativeHtml}
  </div>
</div>
<div class="footer">Prepared using Arcana · Archetype & Shadow Oracle Cards · ${date}</div>
</body>
</html>`;
}
