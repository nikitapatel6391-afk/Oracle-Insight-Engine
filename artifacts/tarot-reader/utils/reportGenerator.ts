import { TarotCard } from "@/data/cards";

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

function formatDate(): string {
  const d = new Date();
  return d.toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });
}

function narrativeToHTML(text: string): string {
  return text
    .split("\n")
    .map((line) => (line.trim() ? `<p>${line.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>` : ""))
    .join("");
}

function esc(text: string): string {
  return text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function buildCardFullMeaningHTML(card: { name: string; keywords: string[]; upright: string; reversed: string; description: string }, isReversed: boolean): string {
  return `
    <div class="card-meaning-section">
      <div class="card-keywords">
        <span class="meaning-label">Keywords</span>
        ${card.keywords.map((k) => `<span class="keyword-pill">${esc(k)}</span>`).join("")}
      </div>
      <div class="meaning-block upright-block">
        <div class="meaning-label">Upright Meaning</div>
        <p>${esc(card.upright)}</p>
      </div>
      <div class="meaning-block reversed-block${isReversed ? " active-orientation" : ""}">
        <div class="meaning-label">Reversed Meaning${isReversed ? ' <span class="orientation-tag">— this card appears reversed</span>' : ""}</div>
        <p>${esc(card.reversed)}</p>
      </div>
      <div class="meaning-block description-block">
        <div class="meaning-label">Full Description</div>
        <p>${esc(card.description)}</p>
      </div>
    </div>
  `;
}

function buildPotentialArchetypeMeaningHTML(card: { name: string; keywords: string[]; upright: string; reversed: string; description: string }, isReversed: boolean): string {
  return `
    <div class="card-meaning-section">
      <div class="card-keywords">
        <span class="meaning-label">Qualities to Embody</span>
        ${card.keywords.map((k) => `<span class="keyword-pill keyword-positive">${esc(k)}</span>`).join("")}
      </div>
      ${isReversed ? `
      <div class="meaning-block emerging-note">
        <div class="meaning-label">A Note on Reversal</div>
        <p>This card appeared reversed — which speaks not to a block, but to an unfolding. The full expression of ${esc(card.name)} is still emerging in you. The reversal is an invitation, not a verdict. The qualities below are what you are growing <em>toward</em>.</p>
      </div>` : ""}
      <div class="meaning-block upright-block highlight-upright">
        <div class="meaning-label">Your Potential Expression</div>
        <p>${esc(card.upright)}</p>
      </div>
      <div class="meaning-block description-block">
        <div class="meaning-label">Full Description</div>
        <p>${esc(card.description)}</p>
      </div>
    </div>
  `;
}

function buildHomeworkItems(c: CardReading): string {
  const card = c.card;
  const name = esc(card.name);
  const k0 = esc(card.keywords[0] || "this pattern");
  const k1 = esc(card.keywords[1] || "this energy");
  const position = c.position;

  let tasks: string[];

  if (position === "Your Archetype") {
    tasks = [
      `<strong>Vision writing (15 min):</strong> Write a vivid, present-tense paragraph as if you are already fully living as <em>${name}</em>. What do you say? How do you carry yourself? How do you make decisions? What does your energy feel like to others?`,
      `<strong>One embodiment act:</strong> Choose a single quality of <em>${name}</em> — particularly <em>${k0}</em> — and deliberately express it in one real interaction this week. Afterwards, note in your journal how it felt to move toward this version of yourself.`,
      `<strong>Role model reflection:</strong> Identify one person (real or fictional) who embodies <em>${name}</em> energy. What specific behaviours do they demonstrate? Choose one to practise this week.`,
    ];
  } else if (card.category === "shadow") {
    tasks = [
      `<strong>Observation tally (daily, 5 min):</strong> Each morning this week, set an intention to notice when <em>${k0}</em> or <em>${k1}</em> arises in your thoughts, language, or behaviour. Keep a simple tally — no judgment, just awareness. Patterns become visible before they can change.`,
      `<strong>Pattern interrupt:</strong> Choose one recurring situation where <em>${name}</em> energy typically activates. When you notice it this week, pause for three slow breaths and ask: <em>"What do I actually need right now?"</em> Write down what surfaces.`,
      `<strong>Compassion letter:</strong> Write a short letter — you don't need to send it — to the younger version of you who first learned the <em>${name}</em> pattern. Acknowledge why it made sense then. Thank it for trying to protect you. Then gently describe what you need now instead.`,
    ];
  } else if (card.category === "transformation") {
    tasks = [
      `<strong>Smallest next step:</strong> Identify the single most concrete, smallest action you could take this week toward the energy of <em>${name}</em>. Not a plan — one act. Do it, then reflect on how it felt to move in that direction.`,
      `<strong>Avoidance audit:</strong> Write down one conversation, decision, or action you have been putting off that relates to <em>${k0}</em>. Set a specific day this week to take it. The <em>${name}</em> card points directly at this threshold.`,
      `<strong>Body check-in:</strong> Once each day, notice where in your body you feel resistance to the change represented by <em>${name}</em>. Breathe into that place for one minute. Notice what shifts.`,
    ];
  } else {
    tasks = [
      `<strong>Conscious role audit:</strong> Spend 5 minutes each morning this week noticing where and how you express <em>${name}</em> energy. Are you in this archetype by choice, or by habit? Journal your observations each evening.`,
      `<strong>Contrast practice:</strong> Choose one moment this week to consciously step into the strengths of <em>${name}</em> — particularly <em>${k0}</em> — with full awareness rather than on automatic pilot. Observe what shifts.`,
      `<strong>One-sentence intention:</strong> Write a single sentence beginning with "This week, I choose to…" that captures how you want to embody <em>${name}</em> more fully. Read it aloud each morning.`,
    ];
  }

  return tasks.map((t) => `<li>${t}</li>`).join("");
}

const sharedCardMeaningStyles = `
  .card-meaning-section {
    margin-top: 16px;
    border-top: 1px solid #e0d6c2;
    padding-top: 16px;
  }
  .card-keywords {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: center;
    margin-bottom: 14px;
  }
  .keyword-pill {
    display: inline-block;
    background: #f0ece2;
    border: 1px solid #d8cead;
    border-radius: 20px;
    padding: 3px 10px;
    font-size: 11px;
    color: #7a6a44;
    letter-spacing: 0.3px;
  }
  .keyword-positive { background: #e8f4f0; border-color: #a8d4c8; color: #2d7a63; }
  .meaning-block {
    margin-bottom: 14px;
  }
  .meaning-label {
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1.8px;
    color: #aaa;
    margin-bottom: 5px;
    display: block;
  }
  .upright-block p { color: #333; }
  .reversed-block p { color: #555; }
  .reversed-block.active-orientation { 
    background: #fdf5f9; 
    border-left: 3px solid #a05c7b; 
    padding: 10px 14px; 
    border-radius: 4px; 
  }
  .reversed-block.active-orientation p { color: #a05c7b; }
  .orientation-tag { 
    font-size: 10px; 
    font-weight: 400; 
    color: #a05c7b; 
    font-style: italic; 
    text-transform: none; 
    letter-spacing: 0; 
  }
  .description-block { 
    background: #fafaf8; 
    border-radius: 4px; 
    padding: 12px 16px; 
    border: 1px solid #e8e2d4; 
  }
  .description-block p { color: #444; font-style: italic; }
  .emerging-note { background: #fffdf0; border-left: 3px solid #c9a84c; padding: 10px 14px; border-radius: 4px; }
  .emerging-note p { color: #7a6030; }
  .highlight-upright { background: #f0faf8; border-left: 3px solid #4ECDC4; padding: 10px 14px; border-radius: 4px; }
  .highlight-upright p { color: #1a5c54; font-weight: 500; }
`;

const integrationStyles = `
  .integration-card { margin: 24px 0; border: 1px solid #e8e4d8; border-radius: 8px; overflow: visible; page-break-inside: avoid; break-inside: avoid; }
  .integration-card-header { padding: 14px 20px 10px; background: #faf8f4; border-bottom: 1px solid #e8e4d8; }
  .integration-position { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.8px; color: #c9a84c; }
  .integration-card-name { font-size: 16px; font-weight: 700; color: #1a1a2e; margin-top: 2px; }
  .journal-section { padding: 16px 20px; border-bottom: 1px solid #e8e4d8; }
  .journal-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.8px; color: #888; margin-bottom: 10px; display: block; }
  .journal-text { color: #333; font-style: italic; font-size: 14px; line-height: 1.7; }
  .homework-section { padding: 16px 20px; background: #f5f9ff; }
  .homework-label-inner { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.8px; color: #3a6ea8; margin-bottom: 10px; display: block; }
  .homework-list { padding-left: 0; list-style: none; }
  .homework-list li { padding: 8px 0 8px 20px; position: relative; font-size: 14px; color: #2a3a52; line-height: 1.65; border-bottom: 1px solid #e0eaf5; }
  .homework-list li:last-child { border-bottom: none; }
  .homework-list li::before { content: "→"; position: absolute; left: 0; color: #3a6ea8; font-weight: 700; }
`;

function buildFullTransformationReport(
  reading: FullReading,
  clientName: string,
  clientEmail: string
): string {
  const cr = reading.cards;

  const currentArchetype = cr[0];
  const motherShadow = cr[1];
  const fatherShadow = cr[2];
  const mumMum = cr[3];
  const mumDad = cr[4];
  const dadMum = cr[5];
  const dadDad = cr[6];
  const transformation = cr[7];
  const potentialArchetype = cr[8];

  const primaryShadowNames = [motherShadow, fatherShadow]
    .filter(Boolean)
    .map((c) => c!.card.name)
    .join(" & ");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Shadow Reading — ${clientName}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Georgia&family=Palatino+Linotype&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: Georgia, "Palatino Linotype", serif;
    background: #f9f7f4;
    color: #1a1a2e;
    line-height: 1.75;
    font-size: 15px;
  }

  .page {
    max-width: 760px;
    margin: 0 auto;
    padding: 60px 48px;
    background: #ffffff;
    min-height: 100vh;
  }

  .cover {
    text-align: center;
    padding: 40px 0 48px;
    border-bottom: 2px solid #c9a84c;
    margin-bottom: 48px;
  }

  .ornament {
    font-size: 24px;
    color: #c9a84c;
    letter-spacing: 8px;
    margin-bottom: 20px;
  }

  h1 {
    font-size: 32px;
    font-weight: 700;
    color: #1a1a2e;
    letter-spacing: 1px;
    margin-bottom: 10px;
  }

  .subtitle {
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 3px;
    color: #c9a84c;
    font-family: Georgia, serif;
    margin-bottom: 24px;
  }

  .client-meta {
    font-size: 14px;
    color: #555;
    margin-top: 8px;
    font-style: italic;
  }

  h2 {
    font-size: 20px;
    font-weight: 700;
    color: #1a1a2e;
    margin: 40px 0 14px;
    padding-bottom: 6px;
    border-bottom: 1px solid #e0d6c2;
    page-break-after: avoid;
    break-after: avoid;
  }

  h3 {
    font-size: 17px;
    font-weight: 700;
    color: #1a1a2e;
    margin: 28px 0 10px;
    page-break-after: avoid;
    break-after: avoid;
  }

  .card-label {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: #c9a84c;
    margin-bottom: 4px;
  }

  .card-name {
    font-size: 22px;
    font-weight: 700;
    color: #1a1a2e;
    margin-bottom: 12px;
  }

  .card-name .reversed-tag {
    font-size: 12px;
    color: #a05c7b;
    font-style: italic;
    font-weight: 400;
    margin-left: 8px;
  }

  .potential-card-name {
    font-size: 22px;
    font-weight: 700;
    color: #1a6055;
    margin-bottom: 12px;
  }

  .potential-card-name .emerging-tag {
    font-size: 12px;
    color: #c9a84c;
    font-style: italic;
    font-weight: 400;
    margin-left: 8px;
  }

  .card-block {
    background: #faf8f4;
    border-left: 4px solid #c9a84c;
    border-radius: 4px;
    padding: 20px 24px;
    margin: 16px 0 24px;
    page-break-inside: avoid;
    break-inside: avoid;
  }

  .shadow-block .card-block { border-left-color: #8B6BE8; }
  .archetype-block .card-block { border-left-color: #4ECDC4; }
  .transformation-block .card-block { border-left-color: #F7B731; }
  .potential-block .card-block { border-left-color: #2d9e8e; background: #f0faf8; }
  .current-shadow-block { background: #f5f2fc; border-left-color: #8B6BE8; }
  .current-potential-block { background: #f0faf8; border-left-color: #4ECDC4; }
  .current-role-note { font-style: italic; color: #5a4060; font-size: 14px; margin: 0 0 16px; line-height: 1.7; }
  .sub-section-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.8px; margin: 16px 0 6px; display: block; }
  .shadow-label { color: #8B6BE8; }
  .potential-label { color: #4ECDC4; }

  p {
    margin-bottom: 14px;
    color: #222;
    orphans: 3;
    widows: 3;
  }

  .section-intro {
    color: #444;
    font-style: italic;
    margin-bottom: 20px;
  }

  .lineage-block {
    margin: 20px 0;
    padding: 16px 20px;
    background: #f4f1ec;
    border-radius: 6px;
    page-break-inside: avoid;
    break-inside: avoid;
  }

  .lineage-title {
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: #8B6BE8;
    margin-bottom: 6px;
  }

  .synthesis-block {
    background: #fffbf0;
    border: 1px solid #e0d098;
    border-radius: 8px;
    padding: 24px 28px;
    margin: 32px 0;
    page-break-inside: avoid;
    break-inside: avoid;
  }

  .synthesis-title {
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: #c9a84c;
    margin-bottom: 14px;
  }

  .footer {
    text-align: center;
    margin-top: 60px;
    padding-top: 24px;
    border-top: 1px solid #e0d6c2;
    color: #888;
    font-size: 12px;
    font-style: italic;
    letter-spacing: 0.5px;
  }

  .divider {
    text-align: center;
    color: #c9a84c;
    font-size: 18px;
    letter-spacing: 6px;
    margin: 32px 0;
  }

  ul { padding-left: 24px; margin-bottom: 14px; }
  ul li { margin-bottom: 8px; color: #333; }

  ${sharedCardMeaningStyles}
  ${integrationStyles}
</style>
</head>
<body>
<div class="page">

  <!-- COVER -->
  <div class="cover">
    <div class="ornament">☽ ◈ ☾</div>
    <h1>Your Shadow Reading</h1>
    <div class="subtitle">An Oracle Card Interpretation &amp; Integration Guide</div>
    <div class="client-meta">Prepared for: <strong>${clientName}</strong>${clientEmail ? ` &nbsp;·&nbsp; ${clientEmail}` : ""}</div>
    <div class="client-meta">Date: ${formatDate()}</div>
  </div>

  <!-- READING OVERVIEW -->
  <h2>Reading Overview</h2>
  <p class="section-intro">
    This reading maps the shadow patterns you inherited from your family system and are expressing in your current life. 
    The cards reveal where your energy gets blocked, how you learned to protect yourself, and the path to integration.
  </p>

  <!-- CURRENT ARCHETYPE -->
  ${currentArchetype ? `
  <div class="shadow-block">
    <div class="card-label">Your Current Role</div>
    <div class="card-name">${currentArchetype.card.name}${currentArchetype.isReversed ? '<span class="reversed-tag">(reversed)</span>' : ""}</div>
    <p class="current-role-note">This is the archetype most alive in how you have been moving through the world — and specifically, how it has been operating in its <strong>shadow expression</strong>. This reading begins here because the shadow side of your current role is the entry point into the lineage patterns that follow.</p>
    <span class="sub-section-label shadow-label">Shadow Expression — How It Is Currently Operating</span>
    <div class="card-block current-shadow-block">
      ${narrativeToHTML(currentArchetype.card.reversed)}
    </div>
    <span class="sub-section-label potential-label">The Archetype's Full Potential — What Is Available to You</span>
    <div class="card-block current-potential-block">
      ${narrativeToHTML(currentArchetype.card.upright)}
    </div>
    ${buildCardFullMeaningHTML(currentArchetype.card, currentArchetype.isReversed)}
  </div>
  ` : ""}

  <!-- PARENTAL SHADOWS -->
  ${motherShadow || fatherShadow ? `
  <h2>Your Primary Shadows: ${primaryShadowNames}</h2>
  <p class="section-intro">
    These are the shadow patterns you absorbed most directly from your parents — the ones that feel most familiar, 
    most like "just the way things are." They are often the hardest to see clearly precisely because they are so close.
  </p>

  ${motherShadow ? `
  <div class="shadow-block">
    <div class="card-label">Shadow from Your Mother</div>
    <div class="card-name">${motherShadow.card.name}${motherShadow.isReversed ? '<span class="reversed-tag">(reversed)</span>' : ""}</div>
    <div class="card-block">
      ${narrativeToHTML(motherShadow.isReversed ? motherShadow.card.reversed : motherShadow.card.upright)}
    </div>
    ${buildCardFullMeaningHTML(motherShadow.card, motherShadow.isReversed)}
  </div>
  ` : ""}

  ${fatherShadow ? `
  <div class="shadow-block">
    <div class="card-label">Shadow from Your Father</div>
    <div class="card-name">${fatherShadow.card.name}${fatherShadow.isReversed ? '<span class="reversed-tag">(reversed)</span>' : ""}</div>
    <div class="card-block">
      ${narrativeToHTML(fatherShadow.isReversed ? fatherShadow.card.reversed : fatherShadow.card.upright)}
    </div>
    ${buildCardFullMeaningHTML(fatherShadow.card, fatherShadow.isReversed)}
  </div>
  ` : ""}
  ` : ""}

  <!-- FAMILY INHERITANCE -->
  ${(mumMum || mumDad || dadMum || dadDad) ? `
  <h2>Your Family Inheritance</h2>
  <p class="section-intro">
    Beneath your parents' shadows lie the patterns they themselves inherited — the roots beneath the roots. 
    Recognising them requires witness, not blame.
  </p>

  ${(mumMum || mumDad) ? `
  <div class="lineage-block">
    <div class="lineage-title">Mother's Lineage</div>
    ${mumMum ? `<h3>Her Mother: ${mumMum.card.name}${mumMum.isReversed ? " (reversed)" : ""}</h3>${narrativeToHTML(mumMum.isReversed ? mumMum.card.reversed : mumMum.card.upright)}${buildCardFullMeaningHTML(mumMum.card, mumMum.isReversed)}` : ""}
    ${mumDad ? `<h3>Her Father: ${mumDad.card.name}${mumDad.isReversed ? " (reversed)" : ""}</h3>${narrativeToHTML(mumDad.isReversed ? mumDad.card.reversed : mumDad.card.upright)}${buildCardFullMeaningHTML(mumDad.card, mumDad.isReversed)}` : ""}
  </div>
  ` : ""}

  ${(dadMum || dadDad) ? `
  <div class="lineage-block">
    <div class="lineage-title">Father's Lineage</div>
    ${dadMum ? `<h3>His Mother: ${dadMum.card.name}${dadMum.isReversed ? " (reversed)" : ""}</h3>${narrativeToHTML(dadMum.isReversed ? dadMum.card.reversed : dadMum.card.upright)}${buildCardFullMeaningHTML(dadMum.card, dadMum.isReversed)}` : ""}
    ${dadDad ? `<h3>His Father: ${dadDad.card.name}${dadDad.isReversed ? " (reversed)" : ""}</h3>${narrativeToHTML(dadDad.isReversed ? dadDad.card.reversed : dadDad.card.upright)}${buildCardFullMeaningHTML(dadDad.card, dadDad.isReversed)}` : ""}
  </div>
  ` : ""}
  ` : ""}

  <!-- PATH FORWARD -->
  ${(transformation || potentialArchetype) ? `
  <h2>The Path Forward${transformation && potentialArchetype ? `: ${transformation.card.name} → ${potentialArchetype.card.name}` : ""}</h2>
  <p class="section-intro">
    The transformation this lineage has been moving toward, and who you are capable of becoming when these shadows are met with awareness.
  </p>

  ${transformation ? `
  <div class="transformation-block">
    <div class="card-label">Transformation Called For</div>
    <div class="card-name">${transformation.card.name}${transformation.isReversed ? '<span class="reversed-tag">(reversed)</span>' : ""}</div>
    <div class="card-block">
      ${narrativeToHTML(transformation.isReversed ? transformation.card.reversed : transformation.card.upright)}
    </div>
    ${buildCardFullMeaningHTML(transformation.card, transformation.isReversed)}
  </div>
  ` : ""}

  ${potentialArchetype ? `
  <div class="potential-block">
    <div class="card-label">Your Archetype</div>
    <div class="${potentialArchetype.isReversed ? "potential-card-name" : "card-name"}">
      ${potentialArchetype.card.name}${potentialArchetype.isReversed ? '<span class="emerging-tag">(emerging)</span>' : ""}
    </div>
    <div class="card-block">
      ${narrativeToHTML(potentialArchetype.card.upright)}
    </div>
    ${buildPotentialArchetypeMeaningHTML(potentialArchetype.card, potentialArchetype.isReversed)}
  </div>
  ` : ""}
  ` : ""}

  <!-- SYNTHESIS -->
  <div class="synthesis-block">
    <div class="synthesis-title">The Reading as a Whole</div>
    ${narrativeToHTML(reading.synthesis)}
  </div>

  <div class="divider">☽ ◈ ☾</div>

  <!-- INTEGRATION -->
  <h2>Integration: Journal Prompts &amp; Behavioural Homework</h2>
  <p class="section-intro">
    Use these prompts and practices over the coming weeks. The journal work helps you <em>see</em> the patterns clearly.
    The behavioural homework helps you <em>change</em> them — one small, concrete act at a time.
  </p>

  ${reading.cards.map((c) => `
  <div class="integration-card">
    <div class="integration-card-header">
      <div class="integration-position">${esc(c.position)}</div>
      <div class="integration-card-name">${esc(c.card.name)}${c.position === "Your Archetype" ? (c.isReversed ? " — Emerging" : "") : (c.isReversed ? " — Reversed" : "")}</div>
    </div>
    <div class="journal-section">
      <span class="journal-label">Journal Prompt</span>
      <p class="journal-text">${esc(c.card.advice)}</p>
    </div>
    <div class="homework-section">
      <span class="homework-label-inner">Behavioural Homework</span>
      <ul class="homework-list">
        ${buildHomeworkItems(c)}
      </ul>
    </div>
  </div>`).join("")}

  <!-- CLOSING -->
  <div class="divider">☽ ◈ ☾</div>

  <h2>A Note on Integration</h2>
  <p>
    Shadow work is not about becoming "better" or "less flawed." It is about integration. 
    The shadows revealed in this reading are not enemies — they are survival strategies that once protected you. 
    By seeing them clearly, you get to choose whether they still serve you.
  </p>
  <p>
    The lineage does not end with what was inherited. It continues through what you choose to become conscious of.
    This reading is an act of that becoming.
  </p>

  <div class="footer">
    <p>Archetype &amp; Shadow Oracle &nbsp;·&nbsp; Nikitha Ramesh Patel</p>
    <p style="margin-top: 6px;">Generated ${formatDate()}</p>
  </div>

</div>
</body>
</html>`;
}

function buildGenericReport(
  reading: FullReading,
  spreadName: string,
  clientName: string,
  clientEmail: string
): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${spreadName} Reading — ${clientName}</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: Georgia, "Palatino Linotype", serif;
    background: #f9f7f4;
    color: #1a1a2e;
    line-height: 1.75;
    font-size: 15px;
  }

  .page {
    max-width: 760px;
    margin: 0 auto;
    padding: 60px 48px;
    background: #ffffff;
    min-height: 100vh;
  }

  .cover {
    text-align: center;
    padding: 40px 0 48px;
    border-bottom: 2px solid #c9a84c;
    margin-bottom: 48px;
  }

  .ornament {
    font-size: 24px;
    color: #c9a84c;
    letter-spacing: 8px;
    margin-bottom: 20px;
  }

  h1 { font-size: 32px; font-weight: 700; color: #1a1a2e; letter-spacing: 1px; margin-bottom: 10px; }
  .subtitle { font-size: 13px; text-transform: uppercase; letter-spacing: 3px; color: #c9a84c; margin-bottom: 24px; }
  .client-meta { font-size: 14px; color: #555; margin-top: 8px; font-style: italic; }

  h2 { font-size: 20px; font-weight: 700; color: #1a1a2e; margin: 40px 0 14px; padding-bottom: 6px; border-bottom: 1px solid #e0d6c2; }
  h3 { font-size: 17px; font-weight: 700; color: #1a1a2e; margin: 28px 0 10px; }

  .card-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; color: #c9a84c; margin-bottom: 4px; }
  .card-name { font-size: 22px; font-weight: 700; color: #1a1a2e; margin-bottom: 12px; }
  .reversed-tag { font-size: 12px; color: #a05c7b; font-style: italic; font-weight: 400; margin-left: 8px; }

  .card-block { background: #faf8f4; border-left: 4px solid #c9a84c; border-radius: 4px; padding: 20px 24px; margin: 16px 0 24px; }
  .shadow-block .card-block { border-left-color: #8B6BE8; }
  .archetype-block .card-block { border-left-color: #4ECDC4; }
  .transformation-block .card-block { border-left-color: #F7B731; }

  p { margin-bottom: 14px; color: #222; }
  .section-intro { color: #444; font-style: italic; margin-bottom: 20px; }

  .synthesis-block { background: #fffbf0; border: 1px solid #e0d098; border-radius: 8px; padding: 24px 28px; margin: 32px 0; }
  .synthesis-title { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; color: #c9a84c; margin-bottom: 14px; }

  .footer { text-align: center; margin-top: 60px; padding-top: 24px; border-top: 1px solid #e0d6c2; color: #888; font-size: 12px; font-style: italic; }
  .divider { text-align: center; color: #c9a84c; font-size: 18px; letter-spacing: 6px; margin: 32px 0; }

  ${sharedCardMeaningStyles}
  ${integrationStyles}
</style>
</head>
<body>
<div class="page">

  <div class="cover">
    <div class="ornament">☽ ◈ ☾</div>
    <h1>Your ${spreadName} Reading</h1>
    <div class="subtitle">An Oracle Card Interpretation &amp; Integration Guide</div>
    <div class="client-meta">Prepared for: <strong>${clientName}</strong>${clientEmail ? ` &nbsp;·&nbsp; ${clientEmail}` : ""}</div>
    <div class="client-meta">Date: ${formatDate()}</div>
  </div>

  <h2>Reading Overview</h2>
  <p class="section-intro">${reading.opening}</p>

  ${reading.cards.map((c) => {
    const catClass = c.card.category === "shadow"
      ? "shadow-block"
      : c.card.category === "archetype"
      ? "archetype-block"
      : "transformation-block";
    return `
  <div class="${catClass}">
    <div class="card-label">${c.position}</div>
    <div class="card-name">${c.card.name}${c.isReversed ? '<span class="reversed-tag">(reversed)</span>' : ""}</div>
    <div class="card-block">
      ${narrativeToHTML(c.narrative)}
    </div>
    ${buildCardFullMeaningHTML(c.card, c.isReversed)}
  </div>`;
  }).join("")}

  <div class="synthesis-block">
    <div class="synthesis-title">The Reading as a Whole</div>
    ${narrativeToHTML(reading.synthesis)}
  </div>

  <div class="divider">☽ ◈ ☾</div>

  <h2>Integration: Journal Prompts &amp; Behavioural Homework</h2>
  <p class="section-intro">
    Use these prompts and practices over the coming weeks. The journal work helps you <em>see</em> the patterns clearly.
    The behavioural homework helps you <em>change</em> them — one small, concrete act at a time.
  </p>

  ${reading.cards.map((c) => `
  <div class="integration-card">
    <div class="integration-card-header">
      <div class="integration-position">${esc(c.position)}</div>
      <div class="integration-card-name">${esc(c.card.name)}${c.position === "Your Archetype" ? (c.isReversed ? " — Emerging" : "") : (c.isReversed ? " — Reversed" : "")}</div>
    </div>
    <div class="journal-section">
      <span class="journal-label">Journal Prompt</span>
      <p class="journal-text">${esc(c.card.advice)}</p>
    </div>
    <div class="homework-section">
      <span class="homework-label-inner">Behavioural Homework</span>
      <ul class="homework-list">
        ${buildHomeworkItems(c)}
      </ul>
    </div>
  </div>`).join("")}

  <div class="divider">☽ ◈ ☾</div>

  <h2>A Note on Integration</h2>
  <p>Shadow work is not about becoming "better" or "less flawed." It is about integration. The cards revealed in this reading are not adversaries — they are teachers. By meeting them with awareness, you get to choose which patterns still serve you.</p>

  <div class="footer">
    <p>Archetype &amp; Shadow Oracle &nbsp;·&nbsp; Nikitha Ramesh Patel</p>
    <p style="margin-top: 6px;">Generated ${formatDate()}</p>
  </div>

</div>
</body>
</html>`;
}

export function generateClientReportHTML(
  reading: FullReading,
  spreadName: string,
  clientName: string,
  clientEmail: string
): string {
  if (spreadName === "Full Transformation") {
    return buildFullTransformationReport(reading, clientName, clientEmail);
  }
  return buildGenericReport(reading, spreadName, clientName, clientEmail);
}
