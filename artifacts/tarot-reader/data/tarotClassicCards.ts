export type Suit = "major" | "wands" | "cups" | "swords" | "pentacles";

export interface ClassicCard {
  id: string;
  name: string;
  suit: Suit;
  number: string;
  keywords: string[];
  upright: string;
  reversed: string;
}

export const CLASSIC_CARDS: ClassicCard[] = [
  // ── MAJOR ARCANA ──────────────────────────────────────────────────────
  {
    id: "maj-00", name: "The Fool", suit: "major", number: "0",
    keywords: ["beginnings", "spontaneity", "innocence", "free spirit"],
    upright: "A fresh start full of excitement and unlimited potential. You are stepping into the unknown with an open heart, ready to embrace whatever life offers. Trust the journey and leap forward with childlike wonder.",
    reversed: "Recklessness or naivety causing you to overlook real risks. You may be holding yourself back out of fear, or rushing into something without proper preparation. Pause to ground yourself before the next step.",
  },
  {
    id: "maj-01", name: "The Magician", suit: "major", number: "I",
    keywords: ["willpower", "skill", "manifestation", "resourcefulness"],
    upright: "You have all the tools you need to bring your goals into reality. This is a time of focused action and creative power — channel your energy deliberately and watch what you can manifest. Your skill and willpower are at their peak.",
    reversed: "Talents are being misused or untapped. You may be deceiving yourself or others, or feeling blocked in turning your ideas into action. Reconnect with your genuine intentions before moving forward.",
  },
  {
    id: "maj-02", name: "The High Priestess", suit: "major", number: "II",
    keywords: ["intuition", "mystery", "inner wisdom", "subconscious"],
    upright: "Your intuition is your greatest guide right now. Withdraw from the noise and sit with what your inner wisdom is telling you. Hidden truths are surfacing — trust your gut over external advice.",
    reversed: "Intuition is being suppressed or ignored. You may be out of touch with your deeper knowing, or secrets are creating confusion. Allow yourself quiet time to reconnect with your inner voice.",
  },
  {
    id: "maj-03", name: "The Empress", suit: "major", number: "III",
    keywords: ["fertility", "abundance", "nurturing", "nature"],
    upright: "A time of growth, creativity, and abundance in all forms. You are called to nurture yourself and others, and to celebrate the beauty and sensuality of life. Creative projects flourish under this energy.",
    reversed: "Creative blocks, dependence, or neglect of self-care. You may be smothering others or feeling creatively dry. Return to nature and self-nurturing to restore your creative flow.",
  },
  {
    id: "maj-04", name: "The Emperor", suit: "major", number: "IV",
    keywords: ["authority", "structure", "stability", "leadership"],
    upright: "Solid structure and disciplined leadership bring lasting results. You are being called to take charge, set clear boundaries, and build something that stands the test of time. Security comes from consistency.",
    reversed: "Rigidity, excessive control, or an abuse of authority. Power may be dominating rather than guiding, or you may be struggling to assert yourself. Find the balance between firmness and flexibility.",
  },
  {
    id: "maj-05", name: "The Hierophant", suit: "major", number: "V",
    keywords: ["tradition", "conformity", "morality", "guidance"],
    upright: "Wisdom is found through tradition, spiritual mentorship, and established systems. You may be seeking guidance from an elder or institution, or being asked to uphold shared values and community bonds.",
    reversed: "Challenging conventions or breaking free from dogma. You are questioning inherited beliefs and seeking your own spiritual path. Be mindful of throwing away genuine wisdom along with limiting rules.",
  },
  {
    id: "maj-06", name: "The Lovers", suit: "major", number: "VI",
    keywords: ["love", "union", "choices", "alignment"],
    upright: "A significant relationship or choice that calls for alignment of your heart and values. Whether romantic or not, true union here comes from being honest about what you genuinely love. This is a moment of deep commitment.",
    reversed: "Misalignment in a relationship or avoidance of an important decision. Fear of commitment or disharmony between partners may be present. Return to your core values to find clarity.",
  },
  {
    id: "maj-07", name: "The Chariot", suit: "major", number: "VII",
    keywords: ["determination", "control", "victory", "willpower"],
    upright: "You have the drive and determination to overcome obstacles and reach your goal. Success comes through focused willpower and harnessing opposing forces toward one clear direction. Keep moving — victory is within reach.",
    reversed: "Lack of direction or forceful aggression blocking progress. You may be trying too hard to control a situation, or feel your inner drives pulling you in conflicting directions. Realign your focus.",
  },
  {
    id: "maj-08", name: "Strength", suit: "major", number: "VIII",
    keywords: ["courage", "patience", "compassion", "inner strength"],
    upright: "True strength lies in patience, compassion, and quiet courage — not force. You have the inner resilience to handle this challenge gently. Lead with love rather than power and you will tame even the wildest situations.",
    reversed: "Self-doubt, fear, or raw emotion overwhelming you. Your inner strength is being tested and it may feel depleted. Reconnect with your courage by practicing small acts of self-compassion.",
  },
  {
    id: "maj-09", name: "The Hermit", suit: "major", number: "IX",
    keywords: ["solitude", "introspection", "guidance", "withdrawal"],
    upright: "A period of withdrawal and inner reflection is needed. Step back from the world to seek your own wisdom — the answers you need are found in silence and honest self-examination. Solitude is the teacher now.",
    reversed: "Isolation becoming loneliness or refusing to seek help. You may be cutting yourself off unnecessarily or avoiding the inner work you know is needed. Reach out gently — connection is healing.",
  },
  {
    id: "maj-10", name: "Wheel of Fortune", suit: "major", number: "X",
    keywords: ["cycles", "fate", "turning point", "luck"],
    upright: "Life's wheel is turning in your favour. A significant change or stroke of luck is at hand — embrace the cycle and trust that what goes around comes around. This is your moment of turning.",
    reversed: "A turn of events that feels unfair or out of your control. You may be resisting natural change or stuck in a repetitive pattern. Acceptance and adaptability are the keys to moving forward.",
  },
  {
    id: "maj-11", name: "Justice", suit: "major", number: "XI",
    keywords: ["fairness", "truth", "cause and effect", "clarity"],
    upright: "A time for honest assessment and fair outcomes. Every action has a consequence — this card asks you to own your truth and face situations with integrity. A just result or legal matter resolves clearly.",
    reversed: "Injustice, dishonesty, or avoiding accountability. You or another may be refusing to take responsibility. Seek clarity and honesty to restore balance before further harm is done.",
  },
  {
    id: "maj-12", name: "The Hanged Man", suit: "major", number: "XII",
    keywords: ["pause", "surrender", "new perspective", "letting go"],
    upright: "A voluntary pause to gain a completely new perspective. Stop fighting the current situation — surrender opens up a wider view. What looks like a sacrifice is actually the gateway to wisdom and release.",
    reversed: "Stagnation, martyrdom, or refusing to let go. You may be creating your own suffering by holding on too tightly or resisting a necessary pause. Examine what you cling to and why.",
  },
  {
    id: "maj-13", name: "Death", suit: "major", number: "XIII",
    keywords: ["endings", "transition", "transformation", "release"],
    upright: "A profound ending that makes way for necessary transformation. Something must be released for a new chapter to begin. This is not loss — it is the most powerful form of renewal. Embrace the transition.",
    reversed: "Resistance to change keeping you trapped in the past. A necessary ending is being refused, creating stagnation. Face what must end so that genuine new life can emerge in its place.",
  },
  {
    id: "maj-14", name: "Temperance", suit: "major", number: "XIV",
    keywords: ["balance", "moderation", "patience", "integration"],
    upright: "Harmony, balance, and the alchemy of blending opposites. You are called to practise moderation and patience, integrating different parts of your experience into a unified whole. Healing flows through this balanced approach.",
    reversed: "Imbalance, excess, or misalignment of purpose. Rushing or forcing things creates discord. Return to patience and moderation to restore the flow that has been disrupted.",
  },
  {
    id: "maj-15", name: "The Devil", suit: "major", number: "XV",
    keywords: ["bondage", "shadow self", "materialism", "addiction"],
    upright: "Patterns of bondage — to a person, substance, or belief — are being highlighted. The chains you see are ones you have the power to remove. This card asks for radical honesty about what you are truly enslaved to.",
    reversed: "Reclaiming freedom or detachment from what once held you. You are breaking free from limiting patterns or dependencies. This is a powerful moment of liberation — trust the process of release.",
  },
  {
    id: "maj-16", name: "The Tower", suit: "major", number: "XVI",
    keywords: ["disruption", "revelation", "chaos", "awakening"],
    upright: "A sudden and dramatic upheaval that shatters false structures. What falls was built on shaky ground — the Tower's destruction opens the way for authentic rebuilding. Though jarring, this change is ultimately liberating.",
    reversed: "Avoiding an inevitable collapse or prolonging chaos. You may be delaying a necessary breakdown or the aftermath of disruption is lingering. Surrender the need for control and allow reconstruction to begin.",
  },
  {
    id: "maj-17", name: "The Star", suit: "major", number: "XVII",
    keywords: ["hope", "renewal", "serenity", "inspiration"],
    upright: "After difficulty comes hope, healing, and renewed faith. You are being bathed in gentle starlight — rest, restore, and allow yourself to believe again. This is a time of deep spiritual renewal and quiet joy.",
    reversed: "Loss of faith, despair, or feeling disconnected from your sense of purpose. Hope may feel far away right now. Return to small acts of self-care and beauty to slowly rekindle your inner light.",
  },
  {
    id: "maj-18", name: "The Moon", suit: "major", number: "XVIII",
    keywords: ["illusion", "fear", "subconscious", "confusion"],
    upright: "Things are not as they appear. The Moon illuminates the subconscious, bringing fears, dreams, and hidden patterns to the surface. Trust your intuition over logic right now, and walk carefully through the uncertainty.",
    reversed: "Releasing illusions or confusion beginning to clear. Hidden truths are surfacing and mental fog is lifting. Be gentle with yourself as you navigate the shift from illusion to clarity.",
  },
  {
    id: "maj-19", name: "The Sun", suit: "major", number: "XIX",
    keywords: ["joy", "success", "vitality", "clarity"],
    upright: "Radiant success, joy, and clarity. All things are illuminated in the best light — relationships, projects, and inner states flourish. This is one of the most positive cards in the deck. Celebrate and let your light shine.",
    reversed: "Temporary dimming of your light — perhaps through self-doubt or setbacks. The sun is still there behind the clouds. Focus on gratitude and small joys to reconnect with the warmth of this energy.",
  },
  {
    id: "maj-20", name: "Judgement", suit: "major", number: "XX",
    keywords: ["reflection", "reckoning", "awakening", "renewal"],
    upright: "A powerful awakening and call to rise into your higher self. You are being invited to evaluate your life with compassion and honesty. Release guilt and regret — you are ready for a meaningful new chapter.",
    reversed: "Harsh self-judgment or avoiding an important inner reckoning. You may be dwelling in guilt or refusing the call to change. Offer yourself the same forgiveness you would give to someone you love.",
  },
  {
    id: "maj-21", name: "The World", suit: "major", number: "XXI",
    keywords: ["completion", "integration", "wholeness", "achievement"],
    upright: "A cycle is complete and you stand in wholeness. All the lessons have been integrated — this is the sweet moment of achievement and arrival. Celebrate how far you have come and rest in this sense of fulfilment.",
    reversed: "Feeling incomplete or rushing toward the finish line. A cycle may be dragging on or the lessons of this phase have not yet fully landed. Be patient — completion comes when all threads are truly resolved.",
  },

  // ── WANDS ─────────────────────────────────────────────────────────────
  {
    id: "wan-ace", name: "Ace of Wands", suit: "wands", number: "Ace",
    keywords: ["inspiration", "new beginning", "spark", "potential"],
    upright: "A burst of creative energy and passionate inspiration. A new idea, venture, or project is igniting — seize this spark and channel it with enthusiasm. The universe is handing you a torch; carry it forward.",
    reversed: "Creative block or a false start dampening your momentum. You may feel the spark but struggle to convert it into action. Clear internal resistance first, then the energy will return naturally.",
  },
  {
    id: "wan-02", name: "Two of Wands", suit: "wands", number: "II",
    keywords: ["planning", "vision", "expansion", "future"],
    upright: "You have achieved a first milestone and now stand at the threshold of something bigger. Plan your next expansion boldly — the world is available to you. Personal power and long-term vision are your allies.",
    reversed: "Fear of stepping outside your comfort zone or plans stalling. You may be playing too small or lacking confidence in your vision. Take one concrete step toward the bigger picture.",
  },
  {
    id: "wan-03", name: "Three of Wands", suit: "wands", number: "III",
    keywords: ["progress", "foresight", "expansion", "opportunity"],
    upright: "Your efforts are producing results and broader horizons are opening up. This is a time of confident forward motion — expand, explore, and trust that what you have planted is growing well.",
    reversed: "Delays, obstacles, or a feeling that progress is slower than expected. Recalibrate your timeline and approach, and remain open to travelling a different path to reach your destination.",
  },
  {
    id: "wan-04", name: "Four of Wands", suit: "wands", number: "IV",
    keywords: ["celebration", "harmony", "homecoming", "community"],
    upright: "Joyful celebration, community, and a sense of arrival. A milestone worth honouring has been reached. Gather those you love and appreciate the foundation you have built together. Rest in this happy moment.",
    reversed: "Instability at home or feeling unable to celebrate. A homecoming may be complicated or a milestone goes unacknowledged. Look for inner harmony when external circumstances feel unsettled.",
  },
  {
    id: "wan-05", name: "Five of Wands", suit: "wands", number: "V",
    keywords: ["conflict", "competition", "tension", "diversity"],
    upright: "A period of competition, disagreement, or lively debate. Energy is scattered in many directions — this friction, while challenging, can spark innovation if directed constructively. Choose your battles wisely.",
    reversed: "Avoiding conflict at the cost of resolution, or inner tension. The struggle may be internal — competing desires or beliefs pulling you apart. Find one clear priority to focus your energy on.",
  },
  {
    id: "wan-06", name: "Six of Wands", suit: "wands", number: "VI",
    keywords: ["victory", "recognition", "confidence", "success"],
    upright: "Public recognition and well-earned success. Your efforts have been noticed and celebrated. Walk forward with confidence — this victory is real. Let the acknowledgement inspire rather than inflate you.",
    reversed: "Delayed recognition or private doubt undermining your success. You may not be receiving the acknowledgement you deserve, or self-doubt is shadowing genuine achievement. Trust your worth regardless of external validation.",
  },
  {
    id: "wan-07", name: "Seven of Wands", suit: "wands", number: "VII",
    keywords: ["challenge", "perseverance", "defence", "conviction"],
    upright: "You are being challenged to stand your ground and defend what you have built. Competition or opposition is real, but you hold the high ground. Courage and conviction will carry you through this test.",
    reversed: "Feeling overwhelmed, defensive, or abandoning your position under pressure. You may be fighting battles that aren't truly yours, or exhaustion is eroding your resolve. Reassess what is truly worth defending.",
  },
  {
    id: "wan-08", name: "Eight of Wands", suit: "wands", number: "VIII",
    keywords: ["speed", "action", "communication", "momentum"],
    upright: "Rapid movement and swift communication. After a period of waiting, things are now moving quickly. Align your actions with this momentum — act fast, communicate clearly, and stay focused on your target.",
    reversed: "Delays, miscommunication, or energy moving in too many directions at once. The rapid pace may have stalled or become chaotic. Pause, reorder your priorities, and let the momentum clarify before acting.",
  },
  {
    id: "wan-09", name: "Nine of Wands", suit: "wands", number: "IX",
    keywords: ["resilience", "persistence", "boundaries", "stamina"],
    upright: "You are battle-worn but not beaten. This card honours your resilience and calls you to maintain your boundaries in the final stretch. You have everything you need to see this through — keep going.",
    reversed: "Paranoia, defensiveness, or exhaustion making you your own obstacle. Fear of another blow may be causing you to withdraw unnecessarily. Gently lower your guard with trusted allies.",
  },
  {
    id: "wan-10", name: "Ten of Wands", suit: "wands", number: "X",
    keywords: ["burden", "overcommitment", "responsibility", "hard work"],
    upright: "You are carrying a heavy load — possibly more than is necessary. While your determination is admirable, delegation and release are being called for. Review what truly requires your energy and what can be set down.",
    reversed: "Collapse under pressure or a desperate need to drop the burden. Overextension has reached a critical point. Prioritise ruthlessly and ask for help without shame — you cannot do everything alone.",
  },
  {
    id: "wan-pg", name: "Page of Wands", suit: "wands", number: "Page",
    keywords: ["enthusiasm", "exploration", "discovery", "adventure"],
    upright: "A free spirit full of curiosity and fiery enthusiasm exploring new territory. Ideas are exciting and possibilities feel limitless. Channel this youthful energy into consistent follow-through.",
    reversed: "Impatience, scattered energy, or ideas without action. Excitement is present but direction is lacking. Ground your enthusiasm in one clear commitment before launching in multiple directions.",
  },
  {
    id: "wan-kn", name: "Knight of Wands", suit: "wands", number: "Knight",
    keywords: ["action", "adventure", "passion", "impulsiveness"],
    upright: "Bold, passionate, and willing to charge into new territory. The Knight of Wands brings daring energy that can accomplish great things when focused. Act with courage — just be mindful of impulsiveness.",
    reversed: "Recklessness, aggression, or passion burning out before completion. Intensity without direction causes chaos. Slow down slightly and channel your fire into one strategic path.",
  },
  {
    id: "wan-qn", name: "Queen of Wands", suit: "wands", number: "Queen",
    keywords: ["confidence", "creativity", "charisma", "independence"],
    upright: "A warm, passionate, and magnetic leader who knows her power. Creativity and confidence radiate from her — she inspires others without diminishing herself. Step into this energy and own your radiance.",
    reversed: "Jealousy, insecurity, or controlling behaviour masking a creative block. The warmth has turned demanding. Reconnect with your authentic passion rather than performing confidence.",
  },
  {
    id: "wan-kg", name: "King of Wands", suit: "wands", number: "King",
    keywords: ["vision", "leadership", "entrepreneurship", "boldness"],
    upright: "A visionary leader with the boldness to bring big ideas to life. His fire is controlled and strategic — he inspires through action and leads by example. Embody this energy and take the lead.",
    reversed: "Arrogance, domineering behaviour, or grand plans without substance. Power is being wielded clumsily or for the wrong reasons. Return to humility and genuine purpose.",
  },

  // ── CUPS ──────────────────────────────────────────────────────────────
  {
    id: "cup-ace", name: "Ace of Cups", suit: "cups", number: "Ace",
    keywords: ["love", "intuition", "new feelings", "compassion"],
    upright: "An overflowing cup of love, compassion, and emotional new beginnings. Your heart is opening to give and receive love more freely. This is a beautiful invitation to lead from the heart.",
    reversed: "Emotional blockage, repressed feelings, or creative depletion. Love is being held back — either given reluctantly or withheld from yourself. Gently open to what wishes to flow through you.",
  },
  {
    id: "cup-02", name: "Two of Cups", suit: "cups", number: "II",
    keywords: ["partnership", "mutual attraction", "connection", "harmony"],
    upright: "A deep mutual connection, attraction, or partnership forming. There is genuine balance and reciprocity between two people. This union — romantic or otherwise — is built on real affinity and respect.",
    reversed: "Imbalance, miscommunication, or a disconnection in a valued relationship. One person may be giving more than the other, or important feelings remain unspoken. Return to honest, open dialogue.",
  },
  {
    id: "cup-03", name: "Three of Cups", suit: "cups", number: "III",
    keywords: ["celebration", "friendship", "community", "joy"],
    upright: "Joyful reunion, friendship, and communal celebration. Your people are around you and there is much to celebrate together. Allow yourself to receive the warmth of community and honour your relationships.",
    reversed: "Overindulgence, gossip, or a friendship triangle causing tension. Social energy may have soured or celebration has tipped into excess. Reconnect with genuine, meaningful bonds.",
  },
  {
    id: "cup-04", name: "Four of Cups", suit: "cups", number: "IV",
    keywords: ["apathy", "contemplation", "withdrawal", "reevaluation"],
    upright: "A period of quiet withdrawal and inner contemplation. Something is being offered but you may not yet see it. This card asks you to examine what you truly want before moving forward — not all opportunities are the right ones.",
    reversed: "Emerging from apathy or finally accepting a long-resisted opportunity. The period of withdrawal is ending and motivation is returning. Say yes to what has been quietly waiting for your attention.",
  },
  {
    id: "cup-05", name: "Five of Cups", suit: "cups", number: "V",
    keywords: ["grief", "loss", "disappointment", "regret"],
    upright: "Grief and disappointment over a loss or unmet expectation. Allow yourself to mourn what has been lost — this is necessary. But when you are ready, turn to see the cups still standing. Something remains worth nurturing.",
    reversed: "Moving through grief and choosing to focus forward. The heaviness of loss is beginning to lift and you are finding your way back to hope. Be gentle with your healing — it takes exactly as long as it takes.",
  },
  {
    id: "cup-06", name: "Six of Cups", suit: "cups", number: "VI",
    keywords: ["nostalgia", "innocence", "past", "reunion"],
    upright: "Sweet nostalgia and the innocence of childhood are revisiting you. A reunion, happy memory, or return to simpler times is at hand. Enjoy the warmth of the past without letting it hold you captive.",
    reversed: "Living too much in the past or clinging to nostalgia at the expense of the present. Childhood wounds may be influencing current behaviour. Acknowledge the past with compassion and choose the present.",
  },
  {
    id: "cup-07", name: "Seven of Cups", suit: "cups", number: "VII",
    keywords: ["fantasy", "choices", "illusion", "wishful thinking"],
    upright: "Many tempting choices or dreams are before you, but not all are real. This is a time to discern between fantasy and genuine opportunity. Ground your imagination in honest assessment before committing to a path.",
    reversed: "Cutting through illusion and choosing one clear direction. The fog of too many options is clearing and you are beginning to see what is truly worth pursuing. Act with intentionality.",
  },
  {
    id: "cup-08", name: "Eight of Cups", suit: "cups", number: "VIII",
    keywords: ["withdrawal", "disillusionment", "seeking truth", "departure"],
    upright: "Leaving behind what no longer fulfils, in search of deeper meaning. This is not failure — it is the courage to walk away from the familiar when your soul knows something more awaits. Trust this quiet calling.",
    reversed: "Staying in a situation that no longer serves, or returning to what was left. Fear of the unknown may be keeping you tethered to empty familiarity. Honour what drew you to leave in the first place.",
  },
  {
    id: "cup-09", name: "Nine of Cups", suit: "cups", number: "IX",
    keywords: ["satisfaction", "gratitude", "contentment", "wish fulfillment"],
    upright: "The wish card. Emotional fulfilment, satisfaction, and abundance are present. A desire has been or is being granted. Allow yourself to receive this good fortune with genuine gratitude.",
    reversed: "Overindulgence, shallow pleasure, or wishes that, once fulfilled, bring less joy than expected. True contentment cannot come from the outside alone. Deepen your inner relationship with satisfaction.",
  },
  {
    id: "cup-10", name: "Ten of Cups", suit: "cups", number: "X",
    keywords: ["happiness", "family", "harmony", "lasting joy"],
    upright: "Long-lasting emotional fulfilment, family harmony, and genuine happiness. This is the dream made real — love, community, and belonging coming together beautifully. Cherish and protect what you have built.",
    reversed: "Family tension, disharmony at home, or a gap between the dream of happiness and its reality. Values or visions may be misaligned within a close group. Open, compassionate communication is the remedy.",
  },
  {
    id: "cup-pg", name: "Page of Cups", suit: "cups", number: "Page",
    keywords: ["curiosity", "sensitivity", "creative beginnings", "intuition"],
    upright: "A gentle, imaginative soul with a message from the heart. Expect surprising emotional or creative news. Stay open to unconventional ideas and the quieter callings of your intuition.",
    reversed: "Emotional immaturity, moodiness, or creative dreams being suppressed. Feelings are not being expressed honestly or constructively. Create a safe channel for your inner emotional world.",
  },
  {
    id: "cup-kn", name: "Knight of Cups", suit: "cups", number: "Knight",
    keywords: ["romance", "charm", "imagination", "idealism"],
    upright: "A romantic and idealistic soul following his heart. The Knight of Cups brings emotional invitations — a proposal, creative offer, or heartfelt message. Move toward what genuinely moves you.",
    reversed: "Moodiness, unrealistic expectations, or emotional manipulation. The romantic ideal is obscuring practical reality. Examine whether feelings are leading or misleading the way forward.",
  },
  {
    id: "cup-qn", name: "Queen of Cups", suit: "cups", number: "Queen",
    keywords: ["compassion", "empathy", "emotional intelligence", "nurturing"],
    upright: "A deeply compassionate and emotionally intelligent presence who holds space without losing herself. Lead with empathy today — both for others and for the tender parts of yourself.",
    reversed: "Emotional overwhelm, codependency, or using sensitivity as a manipulation tool. Boundaries are blurred and self-care has been neglected. Return to your own emotional centre first.",
  },
  {
    id: "cup-kg", name: "King of Cups", suit: "cups", number: "King",
    keywords: ["emotional balance", "wisdom", "calm", "leadership"],
    upright: "Emotional mastery combined with wisdom and generosity. This leader feels deeply but is not ruled by feelings — he brings calm and understanding to turbulent situations. Be a steady, wise presence for those around you.",
    reversed: "Emotional manipulation, moodiness, or repressed feelings creating toxicity. The emotional maturity is absent or weaponised. Honest self-examination of emotional patterns is needed.",
  },

  // ── SWORDS ────────────────────────────────────────────────────────────
  {
    id: "swd-ace", name: "Ace of Swords", suit: "swords", number: "Ace",
    keywords: ["clarity", "truth", "breakthrough", "new thinking"],
    upright: "A razor-sharp breakthrough in clarity and truth. A new idea, legal matter, or honest conversation cuts through confusion. Speak your truth and face facts clearly — the mind is powerful and decisive right now.",
    reversed: "Confusion, misinformation, or painful truths being avoided. The clarity available to you is being blocked by fear or dishonesty. Commit to the truth, however uncomfortable.",
  },
  {
    id: "swd-02", name: "Two of Swords", suit: "swords", number: "II",
    keywords: ["indecision", "stalemate", "blocked emotions", "avoidance"],
    upright: "A difficult decision is being postponed. You may have blindfolded yourself to avoid a painful choice, but the stalemate cannot last. Gather the information you need and trust your own discernment.",
    reversed: "Releasing a long-held indecision or the truth finally breaking through. The mental stalemate is resolving. Be prepared to face what you have been avoiding — clarity is a relief, not a threat.",
  },
  {
    id: "swd-03", name: "Three of Swords", suit: "swords", number: "III",
    keywords: ["heartbreak", "grief", "sorrow", "separation"],
    upright: "Painful heartbreak, grief, or betrayal that must be fully felt. This card does not permit avoidance — to heal, you must grieve. Allow the tears, honour the wound, and trust that the storm will pass.",
    reversed: "Moving through heartbreak or releasing lingering grief. The sharpest pain is easing. Forgiveness and letting go — of others and yourself — are the final acts of this healing.",
  },
  {
    id: "swd-04", name: "Four of Swords", suit: "swords", number: "IV",
    keywords: ["rest", "recovery", "contemplation", "retreat"],
    upright: "You need rest and time to recover from recent battles. Step back from the fray — this is not defeat, it is necessary restoration. Allow your mind and body to replenish before returning to action.",
    reversed: "Restlessness, burnout, or returning to activity too soon after a difficult period. You are pushing yourself back into gear before you are ready. Honour the healing that is still in progress.",
  },
  {
    id: "swd-05", name: "Five of Swords", suit: "swords", number: "V",
    keywords: ["conflict", "tension", "loss", "dishonour"],
    upright: "A conflict with no true winner. Victory here comes at the cost of relationships or integrity. Examine whether winning this battle is worth what it will cost. Sometimes the wisest move is to walk away.",
    reversed: "A painful conflict finally resolving, or lingering hostility easing. Wounds from the battle are healing. Genuine reconciliation requires humility from both parties.",
  },
  {
    id: "swd-06", name: "Six of Swords", suit: "swords", number: "VI",
    keywords: ["transition", "moving on", "travel", "recovery"],
    upright: "Moving away from turbulence toward calmer waters. This transition may be bittersweet but it is necessary. Let what no longer serves stay behind — you are heading somewhere better.",
    reversed: "Resistance to a necessary transition or being pulled back into turbulence. You may be dragging old baggage into a new chapter. Release what belongs to the past to make the crossing easier.",
  },
  {
    id: "swd-07", name: "Seven of Swords", suit: "swords", number: "VII",
    keywords: ["deception", "strategy", "escape", "cunning"],
    upright: "Strategic action, perhaps avoiding direct confrontation or working around a situation. There may be deception at play — examine whether you are being strategically dishonest or whether others are. Diplomacy has its limits.",
    reversed: "Secrets coming to light or a decision to stop running. Deception is unsustainable — truth will emerge. Choose honesty proactively rather than waiting to be caught.",
  },
  {
    id: "swd-08", name: "Eight of Swords", suit: "swords", number: "VIII",
    keywords: ["restriction", "self-imposed limits", "fear", "powerlessness"],
    upright: "You feel trapped but the restrictions are largely self-imposed. The blindfold is of your own making — when you are ready to remove it, you will see a path out has always been there. Challenge your fearful thinking.",
    reversed: "Breaking free from a mental prison or beginning to see your own power again. The limiting beliefs are starting to dissolve. Take one small step of agency and the rest will follow.",
  },
  {
    id: "swd-09", name: "Nine of Swords", suit: "swords", number: "IX",
    keywords: ["anxiety", "nightmares", "fear", "despair"],
    upright: "Sleepless anxiety, fear, or despair — often worse in the mind than in reality. This card acknowledges your suffering without minimising it. Seek support, challenge catastrophic thinking, and remember: darkness always gives way to dawn.",
    reversed: "Releasing anxiety or the worst fears beginning to dissipate. The mind is slowly quietening after a period of distress. Healing is gradual — be patient and compassionate with your nervous system.",
  },
  {
    id: "swd-10", name: "Ten of Swords", suit: "swords", number: "X",
    keywords: ["painful endings", "betrayal", "collapse", "rock bottom"],
    upright: "A painful but final ending — betrayal, collapse, or rock bottom. The good news is that ten swords cannot be added; this is the lowest point and things will begin to turn. What is over is truly over: release and begin again.",
    reversed: "Resistance to a necessary ending or a slow, painful recovery from crisis. You may be refusing to let the cycle close. Accept the ending fully so genuine healing can begin.",
  },
  {
    id: "swd-pg", name: "Page of Swords", suit: "swords", number: "Page",
    keywords: ["curiosity", "vigilance", "honesty", "new ideas"],
    upright: "A sharp-minded, curious young energy eager to learn and communicate. This page brings new ideas and honest, direct communication. Be ready to gather information and speak your truth clearly.",
    reversed: "Gossip, hasty words, or ideas running ahead of understanding. The sharp tongue can wound carelessly. Think before speaking and verify before sharing.",
  },
  {
    id: "swd-kn", name: "Knight of Swords", suit: "swords", number: "Knight",
    keywords: ["ambition", "action", "assertiveness", "directness"],
    upright: "Charging forward with remarkable speed and intellectual confidence. The Knight of Swords cuts to the truth and acts decisively. Make sure direction is clear before unleashing this powerful momentum.",
    reversed: "Reckless aggression, burnout, or argumentative behaviour. The charge has become a stampede. Pause and assess before the pursuit causes unnecessary damage.",
  },
  {
    id: "swd-qn", name: "Queen of Swords", suit: "swords", number: "Queen",
    keywords: ["clarity", "independence", "intelligence", "direct communication"],
    upright: "A brilliantly clear-minded, independent thinker who sees through nonsense with elegant precision. She leads with intellect and honest communication. Speak clearly, think critically, and trust your own sharp perception.",
    reversed: "Cold detachment, bitterness, or cruelty masking pain. The clarity has curdled into cynicism. Find the warmth beneath the sharpness and reconnect with compassion.",
  },
  {
    id: "swd-kg", name: "King of Swords", suit: "swords", number: "King",
    keywords: ["authority", "truth", "integrity", "decisiveness"],
    upright: "Masterful authority guided by truth, ethics, and clear thinking. The King of Swords cuts through complexity with integrity. Apply this energy to make fair, well-considered decisions that serve the greater good.",
    reversed: "Tyranical thinking, manipulation, or authority used without integrity. Power is being abused or wielded coldly. Reconnect with ethics and justice before making further decisions.",
  },

  // ── PENTACLES ─────────────────────────────────────────────────────────
  {
    id: "pen-ace", name: "Ace of Pentacles", suit: "pentacles", number: "Ace",
    keywords: ["opportunity", "new beginnings", "prosperity", "manifestation"],
    upright: "A golden opportunity for material stability, abundance, or a new financial beginning. The seed of prosperity is being placed in your hands — plant it wisely and tend it with care.",
    reversed: "A missed opportunity or financial setback. Greed or poor planning may have blocked abundance. Return to the fundamentals of careful, grounded action.",
  },
  {
    id: "pen-02", name: "Two of Pentacles", suit: "pentacles", number: "II",
    keywords: ["balance", "adaptability", "time management", "priorities"],
    upright: "Juggling multiple responsibilities with impressive adaptability. Things are in motion and balance requires constant attention. Prioritise wisely and remain flexible as circumstances shift.",
    reversed: "Overwhelm, poor financial management, or losing your balance under pressure. Too many balls are in the air. Reduce your commitments and focus on restoring a manageable rhythm.",
  },
  {
    id: "pen-03", name: "Three of Pentacles", suit: "pentacles", number: "III",
    keywords: ["teamwork", "mastery", "collaboration", "learning"],
    upright: "Skilled collaboration producing excellent results. Your craftsmanship and expertise are appreciated within a team effort. This is a time for learning from others and contributing your unique abilities to a shared goal.",
    reversed: "Lack of teamwork, ego clashes, or poor workmanship. Collaboration has broken down or skills are not being applied diligently. Genuine cooperation requires checking your ego at the door.",
  },
  {
    id: "pen-04", name: "Four of Pentacles", suit: "pentacles", number: "IV",
    keywords: ["stability", "control", "conservation", "security"],
    upright: "A protective grip on resources, stability, or security. Prudent conservation of what you have built. Just ensure that caution does not tip into hoarding — generosity also flows back to you.",
    reversed: "Excessive hoarding, materialism, or fear of financial loss driving rigid behaviour. What you grasp too tightly may slip away regardless. Practise measured generosity and trust in flow.",
  },
  {
    id: "pen-05", name: "Five of Pentacles", suit: "pentacles", number: "V",
    keywords: ["hardship", "lack", "isolation", "struggle"],
    upright: "A time of hardship, financial strain, or feeling left out in the cold. Help is often closer than it appears — look up and ask for it. This struggle, however real, is temporary.",
    reversed: "Recovery from hardship or finally accepting help that was offered. The worst of the financial or material difficulty is easing. Humble yourself enough to receive the support that is available.",
  },
  {
    id: "pen-06", name: "Six of Pentacles", suit: "pentacles", number: "VI",
    keywords: ["generosity", "charity", "giving", "sharing"],
    upright: "Generosity, fair exchange, and the beautiful flow of giving and receiving. Whether you are the giver or receiver right now, wealth circulates when shared freely and without strings attached.",
    reversed: "Strings-attached giving, inequality, or debts creating resentment. Generosity may be conditional or resources are being withheld unfairly. Examine your relationship with giving and receiving.",
  },
  {
    id: "pen-07", name: "Seven of Pentacles", suit: "pentacles", number: "VII",
    keywords: ["patience", "investment", "long-term vision", "assessment"],
    upright: "Pausing to review the fruits of your long-term efforts. Are you investing your time and energy wisely? This card asks for honest assessment of your progress and the patience to let good things fully ripen.",
    reversed: "Impatience, poor investment of time or money, or rewarding work that never comes. Reassess what you are investing in and whether it genuinely aligns with your long-term goals.",
  },
  {
    id: "pen-08", name: "Eight of Pentacles", suit: "pentacles", number: "VIII",
    keywords: ["diligence", "skill development", "craftsmanship", "dedication"],
    upright: "Dedicated practice and mastery through disciplined effort. You are honing your craft with patient focus. This card rewards those who commit to learning and doing the work with care.",
    reversed: "Lack of focus, perfectionism, or working hard in the wrong direction. Effort is being expended but results are not satisfying. Reexamine your methods and ensure you are working smart, not just hard.",
  },
  {
    id: "pen-09", name: "Nine of Pentacles", suit: "pentacles", number: "IX",
    keywords: ["abundance", "luxury", "independence", "self-sufficiency"],
    upright: "You have built something remarkable through your own efforts and are now enjoying well-earned abundance. This is a time of self-sufficiency, luxury, and independent flourishing. Savour this harvest.",
    reversed: "Financial dependence, overworking to maintain appearances, or gains feeling hollow. True abundance is inner as much as outer. Examine whether you are genuinely satisfied by what you have built.",
  },
  {
    id: "pen-10", name: "Ten of Pentacles", suit: "pentacles", number: "X",
    keywords: ["legacy", "long-term success", "family wealth", "foundation"],
    upright: "Lasting wealth, family legacy, and the fulfilment of generational security. What you have built will endure and benefit those who come after you. This is the peak of material and familial success.",
    reversed: "Family conflict over wealth, a shaky legacy, or short-term thinking undermining long-term security. The foundations of lasting success need honest assessment and collective effort.",
  },
  {
    id: "pen-pg", name: "Page of Pentacles", suit: "pentacles", number: "Page",
    keywords: ["ambition", "diligence", "new skills", "opportunity"],
    upright: "An eager, grounded student ready to learn and build. New practical opportunities or skills are emerging. Approach this beginning with dedication and methodical attention — slow and steady wins here.",
    reversed: "Lack of progress, boredom, or unrealistic dreams without practical action. Ambition must be matched by consistent effort. Start with the unglamorous basics and build from there.",
  },
  {
    id: "pen-kn", name: "Knight of Pentacles", suit: "pentacles", number: "Knight",
    keywords: ["hard work", "productivity", "reliability", "routine"],
    upright: "Steady, reliable, and methodical — this Knight earns his rewards through consistent work. Progress may be slow but it is solid. Commit to the process and trust that diligence pays.",
    reversed: "Boredom, stagnation, or work without passion dulling your effectiveness. Routine has become a rut. Find a small area of inspired action within the familiar structure.",
  },
  {
    id: "pen-qn", name: "Queen of Pentacles", suit: "pentacles", number: "Queen",
    keywords: ["nurturing", "practicality", "financial security", "warmth"],
    upright: "A warm, practical, and resourceful leader who creates beauty and security around her. She manages abundance wisely and nurtures those in her care. Bring this grounded, generous energy to your own home and work.",
    reversed: "Financial anxiety, neglect of home life, or smothering materialism. The nurturing has become controlling or the practical focus has tipped into worry. Restore warmth and trust in your own capability.",
  },
  {
    id: "pen-kg", name: "King of Pentacles", suit: "pentacles", number: "King",
    keywords: ["wealth", "business", "security", "leadership"],
    upright: "A master of the material world — reliable, wealthy, and generous with those he leads. The King of Pentacles builds lasting empires through patient wisdom. Lead with integrity and steward your resources well.",
    reversed: "Greed, materialism, or stubbornness blocking genuine growth. Wealth is being hoarded or status is confused with worth. Return to the values of honest work and genuine contribution.",
  },
];

// Lookup by id
export function findClassicCardById(id: string): ClassicCard | undefined {
  return CLASSIC_CARDS.find((c) => c.id === id);
}

// Suit display names
export const SUIT_LABELS: Record<Suit, string> = {
  major: "Major Arcana",
  wands: "Wands",
  cups: "Cups",
  swords: "Swords",
  pentacles: "Pentacles",
};

export const SUIT_COLORS: Record<Suit, string> = {
  major: "#F7B731",
  wands: "#E85D04",
  cups: "#4ECDC4",
  swords: "#8B6BE8",
  pentacles: "#5CB85C",
};
