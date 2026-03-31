export type CardCategory = "shadow" | "archetype" | "transformation";

export interface TarotCard {
  id: string;
  name: string;
  number: number;
  category: CardCategory;
  keywords: string[];
  upright: string;
  reversed: string;
  description: string;
  advice: string;
}

export const shadowCards: TarotCard[] = [
  {
    id: "shadow-1",
    name: "Victim",
    number: 1,
    category: "shadow",
    keywords: ["powerlessness", "blame", "martyrdom", "self-pity", "awareness of personal power"],
    upright: "Own your choices and reclaim your power. Awareness of personal power is available.",
    reversed: "Feeling powerless, blaming others for your circumstances, surrendering personal agency.",
    description: "When the Victim appears in a shadow reading, it is a powerful mirror showing you where you have surrendered your personal agency. You may be caught in a narrative where life is happening to you rather than through you — blaming circumstances, other people, or bad luck for your current situation. The shadow Victim finds a perverse comfort in powerlessness because it absolves you of responsibility: if everything is someone else's fault, you never have to change. This card asks you to examine your stories honestly. While your pain may be real and valid, staying in victimhood keeps you trapped in the past. Reclaiming your power means acknowledging that even in difficult circumstances, you have choices — and those choices shape your future.",
    advice: "Where have you given away your power?"
  },
  {
    id: "shadow-2",
    name: "Tyrant",
    number: 2,
    category: "shadow",
    keywords: ["control", "domination", "intimidation", "authority", "leadership potential"],
    upright: "Channel authority wisely, not fearfully. Leadership potential awaits conscious expression.",
    reversed: "Controlling, domineering behaviour stemming from deep insecurity and fear of powerlessness.",
    description: "When the Tyrant appears in a shadow reading, it exposes the ways you exert power over others — or over yourself — through fear, intimidation, or rigid control. This may manifest as domineering behaviour in relationships, an unrelenting inner critic that rules through shame, or a compulsive need to bend situations to your will. The shadow Tyrant often emerges from a history of feeling powerless; having once been controlled, you now overcompensate by controlling everything. This card reveals that your iron grip is actually a sign of deep vulnerability. True authority doesn't need to dominate — it inspires. Examine where fear is masquerading as leadership in your life, and consider what would happen if you loosened your grip.",
    advice: "How can you lead without oppressing others?"
  },
  {
    id: "shadow-3",
    name: "Martyr",
    number: 3,
    category: "shadow",
    keywords: ["self-sacrifice", "over-giving", "resentment", "martyrdom", "compassion"],
    upright: "Give freely, but do not lose yourself. Compassion extended to self is medicine.",
    reversed: "Over-sacrificing to be seen, needed, or to earn love that is perceived as undeserved.",
    description: "When the Martyr appears in a shadow reading, it reveals a deep pattern of self-sacrifice that has become your identity. You may be giving until you're depleted, then wearing your exhaustion as a badge of honour. The shadow Martyr doesn't sacrifice out of pure love — they sacrifice to be seen, to be needed, to earn love they believe they don't inherently deserve. There is often an unspoken ledger of debts: Look how much I've given up for you. This card exposes the hidden transaction beneath your generosity. True giving leaves no resentment. If you feel bitter, depleted, or unappreciated, the Martyr is active. You must learn that your worth is not measured by what you endure but by who you are.",
    advice: "Where are you over-sacrificing yourself?"
  },
  {
    id: "shadow-4",
    name: "Addict",
    number: 4,
    category: "shadow",
    keywords: ["dependency", "escape", "compulsion", "numbness", "creativity & intuition"],
    upright: "Recognise your needs and transform urges into conscious action. Your creativity awaits.",
    reversed: "Dependency and escapism numbing you from confronting deeper pain and unmet needs.",
    description: "When the Addict appears in a shadow reading, it points to patterns of dependency, escapism, or compulsive behaviour that numb you from confronting deeper pain. This isn't limited to substances — the shadow Addict manifests through any compulsive escape: scrolling, overworking, overspending, binge-watching, or obsessive relationships. Beneath every addictive pattern lies an unmet need and an unfelt emotion. You reach for the external because the internal feels unbearable. This card asks you to pause before your next compulsive reach and ask: what am I really hungry for? What feeling am I trying to avoid? Your creativity and aliveness can only be accessed when you stop running from the darkness.",
    advice: "What is your escape, and how can you redirect it positively?"
  },
  {
    id: "shadow-5",
    name: "Judge",
    number: 5,
    category: "shadow",
    keywords: ["criticism", "rigid standards", "condemnation", "harshness", "discernment"],
    upright: "Use judgment wisely, not harshly. Discernment serves you; condemnation destroys.",
    reversed: "Relentless criticism of self and others, impossibly rigid standards, inherited conditional love.",
    description: "When the Judge appears in a shadow reading, it reveals a harsh inner critic or an unforgiving stance toward others. You may be holding yourself or those around you to impossibly rigid standards, finding fault everywhere and offering compassion nowhere. The shadow Judge operates from a place of fear — if you can identify and condemn every flaw, perhaps you can prevent failure or rejection. But this relentless criticism is corrosive. It erodes self-worth, poisons relationships, and creates an atmosphere where nothing is ever good enough. This card asks: whose voice is your inner judge really echoing? Often, our harshest judgments are inherited from those who taught us love was conditional. Release the gavel. Discernment serves you; condemnation destroys you.",
    advice: "Where are you being too critical of yourself or others?"
  },
  {
    id: "shadow-6",
    name: "Manipulator",
    number: 6,
    category: "shadow",
    keywords: ["covert control", "hidden agendas", "emotional leverage", "deception", "strategic thinking"],
    upright: "Be honest about motives and act consciously. Strategic thinking in service of truth.",
    reversed: "Secret control, withholding information, and using emotional leverage to bend outcomes.",
    description: "When the Manipulator appears in a shadow reading, it shines a light on the covert ways you attempt to control outcomes. You may be using emotional leverage, withholding information, playing people against each other, or presenting a carefully curated version of events to get what you want. The shadow Manipulator often doesn't recognise their own behaviour — they genuinely believe they are just being strategic or keeping the peace. This card asks for radical honesty: examine your recent interactions and ask whether your intentions were transparent. If you needed to hide your true motive, the Manipulator is active. This shadow often stems from early experiences where direct communication was unsafe, but continuing these patterns erodes trust and authentic connection.",
    advice: "Are you influencing situations secretly? How can you act openly?"
  },
  {
    id: "shadow-7",
    name: "Saboteur",
    number: 7,
    category: "shadow",
    keywords: ["self-destruction", "fear of success", "blocks", "undermining", "self-protection"],
    upright: "Turn fear into empowerment. Notice the pattern, name it, choose differently.",
    reversed: "Self-destructive, fear-driven behaviour undercutting success at the moment of breakthrough.",
    description: "When the Saboteur appears in a shadow reading, it reveals the insidious ways you undermine your own success, happiness, or growth. Just as things begin to go well — a new relationship, a promising opportunity, a moment of peace — something inside you pulls the rug out. You might procrastinate on deadlines, pick fights with loved ones, or make self-destructive choices at precisely the wrong moment. The shadow Saboteur acts from a place of deep unworthiness: if you don't believe you deserve good things, you will unconsciously destroy them before they can be taken from you. This card is one of the most important in the deck because recognising the Saboteur is the first step to disarming it. Notice the pattern. Name it. Choose differently.",
    advice: "Where are you undermining yourself?"
  },
  {
    id: "shadow-8",
    name: "Coward",
    number: 8,
    category: "shadow",
    keywords: ["avoidance", "fear of truth", "comfort over growth", "silence", "survival instinct"],
    upright: "Face fear to grow stronger. Courage exists within — step around the wall into the light.",
    reversed: "Choosing comfort over growth, silence over truth, and safety over authenticity.",
    description: "When the Coward appears in a shadow reading, it confronts you with the uncomfortable truth that you are choosing comfort over growth, silence over truth, and safety over authenticity. You may be avoiding difficult conversations, staying in situations that have outgrown you, or refusing to stand up for what you know is right. The shadow Coward is not about a lack of courage — it's about allowing fear to make your decisions for you. Every time you swallow your truth, shrink from a challenge, or stay in the familiar simply because the unknown is frightening, the Coward grows stronger. This card reminds you that the courage exists within you — you need only step around the wall into the light.",
    advice: "Which fears are holding you back?"
  },
  {
    id: "shadow-9",
    name: "Imposter",
    number: 9,
    category: "shadow",
    keywords: ["self-doubt", "fraud syndrome", "hiding gifts", "masks", "confidence"],
    upright: "Acknowledge your worth and step forward. You are not a fraud — you are afraid of your own brilliance.",
    reversed: "Pervasive belief in fraudulence, over-performing to prove worth, deflecting all recognition.",
    description: "When the Imposter appears in a shadow reading, it reveals a pervasive belief that you are a fraud — that your accomplishments are accidents, your competence is an illusion, and it's only a matter of time before everyone discovers the truth. The shadow Imposter lives in constant anxiety, overworking to prove worth, deflecting compliments, and attributing success to luck rather than ability. This card may also indicate that you are wearing masks — presenting different versions of yourself to different people, none of which feel authentically you. The exhaustion of maintaining these facades is draining your life force. Stop trying to hold the mask together and let yourself be seen. You are not a fraud — you are simply afraid of your own brilliance.",
    advice: "Where are you pretending or hiding your gifts?"
  },
  {
    id: "shadow-10",
    name: "Perfectionist",
    number: 10,
    category: "shadow",
    keywords: ["fear of mistakes", "rigidity", "impossibly high standards", "paralysis", "attention to detail"],
    upright: "Strive for excellence without self-punishment. Done is better than perfect.",
    reversed: "Fear of mistakes has become a prison; perfectionism masking unworthiness and fear of rejection.",
    description: "When the Perfectionist appears in a shadow reading, it reveals that your standards have become a prison. You polish, revise, and perfect endlessly — not out of love for craft, but out of terror that any flaw will lead to rejection. The shadow Perfectionist has confused excellence with survival: somewhere you learned that mistakes were dangerous, that imperfection meant unworthiness. Look around at the beautiful abandoned creations in your life — relationships, projects, dreams you discarded because they weren't flawless. This card asks you to embrace the Japanese concept of wabi-sabi: the beauty of imperfection. Done is better than perfect. Messy and real is more valuable than polished and hollow.",
    advice: "Where is perfectionism limiting you?"
  },
  {
    id: "shadow-11",
    name: "Rebel Without Cause",
    number: 11,
    category: "shadow",
    keywords: ["destructive resistance", "defiance", "chaos", "opposition", "change agent"],
    upright: "Channel rebellion into positive transformation. Stand for something, not just against.",
    reversed: "Reflexive resistance and defiance without vision — destroying but not building.",
    description: "When the Rebel Without Cause appears in a shadow reading, it reveals that your resistance has become reflexive rather than purposeful. You may be opposing authority, convention, or expectations simply for the sake of defiance, without a clear vision of what you're fighting for. The shadow Rebel destroys but doesn't build, tears down but doesn't plant. This pattern often originates from legitimate wounds — you may have been controlled, silenced, or oppressed — but undirected rebellion perpetuates chaos rather than creating change. This card challenges you to transform your destructive energy into constructive revolution. What do you stand for, not just against? Channel your fire into building the world you want.",
    advice: "How can you challenge norms constructively?"
  },
  {
    id: "shadow-12",
    name: "Shadow Child",
    number: 12,
    category: "shadow",
    keywords: ["unresolved childhood wounds", "emotional triggers", "re-parenting", "emotional insight"],
    upright: "Heal the past to reclaim joy. The wounded child within is asking to be seen and held.",
    reversed: "Unresolved childhood experiences actively driving adult reactions with disproportionate intensity.",
    description: "When the Shadow Child appears in a shadow reading, it signals that unresolved childhood experiences are actively influencing your adult life. You may be reacting to present situations with the emotional intensity of a child who was hurt, neglected, abandoned, or silenced. Triggers that seem disproportionate — rage at minor slights, paralysing fear of rejection, desperate people-pleasing — often trace back to the Shadow Child. This card is an invitation to re-parent yourself. The wounded child within you still needs what they didn't receive: safety, validation, unconditional love, or permission to exist fully. Healing the Shadow Child is not about blame but about compassionate witnessing. Sit with your younger self. Tell them they are safe now.",
    advice: "What childhood pattern still affects you?"
  },
  {
    id: "shadow-13",
    name: "Deceiver",
    number: 13,
    category: "shadow",
    keywords: ["dishonesty", "concealment", "self-deception", "half-truths", "adaptability"],
    upright: "Seek truth and transparency. The truth will set you free, but first it will make you uncomfortable.",
    reversed: "Dishonesty and self-deception weaving illusions that protect the ego at the expense of truth.",
    description: "When the Deceiver appears in a shadow reading, it asks you to confront the lies you are telling — most importantly, the lies you are telling yourself. Self-deception is the Deceiver's most potent weapon: rationalising toxic situations as acceptable, pretending you're fine when you're falling apart, or constructing narratives that protect your ego at the expense of truth. You may also be withholding information from others, presenting half-truths, or living a life that doesn't align with your authentic values. This card reveals that the web of illusion you've built is beginning to dissolve — and while that's terrifying, it's also liberating. The truth will set you free, but first it will make you uncomfortable. Choose honesty, especially with yourself.",
    advice: "Where are you deceiving yourself or others?"
  },
  {
    id: "shadow-14",
    name: "Escapist",
    number: 14,
    category: "shadow",
    keywords: ["avoidance", "checking out", "fantasy", "irresponsibility", "reflection"],
    upright: "Face reality for lasting growth. You are stronger than you think — come back to your life.",
    reversed: "Floating above reality through daydreaming, distraction, or refusing to deal with practical matters.",
    description: "When the Escapist appears in a shadow reading, it reveals that you are checking out of your own life. Whether through daydreaming, substances, excessive entertainment, spiritual bypassing, or simply refusing to deal with practical matters, the shadow Escapist floats above reality rather than inhabiting it. You may be avoiding financial responsibilities, difficult conversations, health concerns, or emotional truths that feel too heavy to face. This card gently but firmly asks you to return to earth. The problems you're avoiding will not dissolve through neglect; they will grow. Come back to your life. Face what needs facing. You are stronger than you think.",
    advice: "Where are you avoiding reality?"
  },
  {
    id: "shadow-15",
    name: "Betrayer",
    number: 15,
    category: "shadow",
    keywords: ["broken trust", "selfishness", "betrayal wounds", "repair", "loyalty awareness"],
    upright: "Rebuild integrity and relationships. Rebuilding trust is slow, patient work — the foundation of everything.",
    reversed: "Trust broken — by you or toward you — leaving wounds that corrupt present relationships.",
    description: "When the Betrayer appears in a shadow reading, it asks you to examine where trust has been broken — by you or toward you — and what remains unhealed. You may have betrayed someone's confidence, broken a promise, or acted in self-interest at another's expense. Alternatively, you may be carrying the wound of having been betrayed, and that unprocessed pain is now causing you to betray yourself — your values, your boundaries, your truth. The shadow Betrayer often acts from desperation or survival, not malice. This card does not condemn you; it invites you to take responsibility and begin repair. Rebuilding trust — with others and with yourself — is slow, patient work, but it is the foundation of every meaningful relationship.",
    advice: "Who do you need to restore trust with?"
  },
  {
    id: "shadow-16",
    name: "Suppressor",
    number: 16,
    category: "shadow",
    keywords: ["suppression", "buried feelings", "denial of needs", "pressure building", "emotional resilience"],
    upright: "Express feelings safely and honestly. Let yourself feel without performing emotional absence.",
    reversed: "Hiding emotions, denying needs, creating armour that buries what must eventually surface.",
    description: "When the Suppressor appears in a shadow reading, it reveals that you have been pushing down emotions, needs, and desires that are demanding to be felt. You may have learned early that certain feelings were unacceptable — anger, grief, desire, joy — and developed sophisticated armour to contain them. But emotions don't disappear when suppressed; they go underground and emerge as anxiety, physical tension, chronic fatigue, sudden outbursts, or depression. This card urges you to create safe spaces for emotional expression — journaling, therapy, movement, art, or trusted conversation. You do not have to perform an emotional explosion; you simply need to stop performing emotional absence. Let yourself feel.",
    advice: "Which emotions are you suppressing?"
  },
  {
    id: "shadow-17",
    name: "Narcissist",
    number: 17,
    category: "shadow",
    keywords: ["self-absorption", "lack of empathy", "need for validation", "self-inflation", "self-worth"],
    upright: "See beyond yourself to connect with others. True self-worth doesn't need an audience.",
    reversed: "Excessive self-focus blocking genuine connection, using others as mirrors for self-validation.",
    description: "When the Narcissist appears in a shadow reading, it reveals an excessive focus on self that is blocking genuine connection. The shadow Narcissist isn't simply vain — they are deeply wounded, using self-inflation to protect against a core belief of worthlessness. You may be dominating conversations, struggling to feel happy for others' successes, requiring constant validation, or becoming enraged when criticised. This card asks you to notice where empathy has been replaced by self-reference: when someone shares their pain, do you truly listen, or do you redirect to your own experience? The paradox of narcissism is that the obsessive focus on self actually prevents you from knowing yourself. True self-worth doesn't need an audience. It exists quietly, allowing space for others to be seen too.",
    advice: "Where are you prioritising your ego over genuine connection?"
  },
  {
    id: "shadow-18",
    name: "Parasite",
    number: 18,
    category: "shadow",
    keywords: ["draining others", "dependency", "energy extraction", "imbalance", "interconnection"],
    upright: "Generate your own energy rather than taking from others. Your vitality already lives within you.",
    reversed: "Taking more than you give; feeding off others' energy, attention, or emotional labour.",
    description: "When the Parasite appears in a shadow reading, it confronts an uncomfortable truth: you may be taking more than you give, feeding off others' energy, attention, emotional labour, or resources while offering little in return. The shadow Parasite may not be intentionally exploitative — they may genuinely not realise how much they depend on others to feel alive, motivated, or stable. You might be the friend who always needs support but rarely offers it, the partner who consumes emotional energy without replenishing it, or the colleague who benefits from others' work without acknowledgment. This card asks: what would happen if you had to generate your own vitality? The energy you seek from others already exists within you — you've simply forgotten how to access it.",
    advice: "Where are you draining others instead of sourcing your own vitality?"
  },
  {
    id: "shadow-19",
    name: "Gossip",
    number: 19,
    category: "shadow",
    keywords: ["spreading discord", "triangulation", "judgment", "indirect anger", "social awareness"],
    upright: "Speak about others as you would speak to them. The antidote is direct communication.",
    reversed: "Using information about others as social currency, bonding through shared judgment.",
    description: "When the Gossip appears in a shadow reading, it exposes the ways you use information about others as social currency, bonding through shared judgment, managing alliances through selective disclosure, or expressing anger indirectly through character assassination. The shadow Gossip often doesn't recognise their behaviour as harmful — I'm just venting or I'm concerned about them becomes the justification for conversations that erode trust and community. This card asks you to examine your motives when you speak about someone who isn't present. Are you genuinely seeking advice, or are you seeking validation for your judgment? Would you say these words to their face? The antidote is direct communication: say it to them, or don't say it at all.",
    advice: "What conversations are you having behind people's backs?"
  },
  {
    id: "shadow-20",
    name: "Miser",
    number: 20,
    category: "shadow",
    keywords: ["scarcity mentality", "hoarding", "withholding", "fear of loss", "resourcefulness"],
    upright: "Share your abundance and trust that more will come. Open hands allow abundance to flow.",
    reversed: "Deep scarcity wound causing hoarding of resources, love, praise, time, and opportunity.",
    description: "When the Miser appears in a shadow reading, it reveals a deep scarcity wound — the belief that there is never enough, that you must hoard resources, love, attention, or opportunities because sharing means losing. The shadow Miser doesn't just apply to money; it extends to withholding praise, love, time, knowledge, or even joy. You may be keeping score, measuring what you give against what you receive, terrified that generosity will leave you depleted. This card exposes the irony of hoarding: by clutching everything tightly, you prevent the flow of abundance that can only circulate through open hands. Ask yourself: what are you truly afraid of losing? And what has this fear already cost you?",
    advice: "Where is scarcity thinking limiting your generosity?"
  },
  {
    id: "shadow-21",
    name: "Bully",
    number: 21,
    category: "shadow",
    keywords: ["intimidation", "cruelty", "diminishing others", "projected insecurity", "strength"],
    upright: "Use your power to uplift, not to diminish. True strength doesn't prove itself by weakening others.",
    reversed: "Using criticism, sarcasm, intimidation, or exclusion to exert power over others.",
    description: "When the Bully appears in a shadow reading, it reveals that you are using power to diminish others — through criticism, sarcasm, intimidation, or exclusion. The shadow Bully may operate overtly through aggression or covertly through passive-aggressive behaviour, withholding, or subtle put-downs that leave others feeling small. Crucially, this card reveals that bullying behaviour always stems from inner pain: the Bully's shadow shows a frightened child within. You may be projecting your own insecurities onto others, attacking in them what you cannot accept in yourself. This card asks you to pause the next time you feel the urge to diminish someone and look inward: what wound is being triggered? True strength doesn't need to prove itself by making others feel weak.",
    advice: "Where are you using force instead of compassion?"
  },
  {
    id: "shadow-22",
    name: "Glutton",
    number: 22,
    category: "shadow",
    keywords: ["excess", "overconsumption", "compulsive filling", "insatiable hunger", "appreciation of abundance"],
    upright: "Enjoy life's pleasures without consuming them compulsively. Tend to the real hunger within.",
    reversed: "Bottomless hunger consuming everything — information, entertainment, food, experiences — to fill a void.",
    description: "When the Glutton appears in a shadow reading, it reveals a bottomless hunger that no amount of consumption can satisfy. The shadow Glutton doesn't just overeat — they overconsume everything: information, entertainment, possessions, experiences, even relationships. There is a frantic quality to this consumption, as though stopping would mean confronting a void within. You may be filling your schedule to avoid silence, buying things to avoid feeling, or consuming content to avoid thinking. This card asks: what is the real hunger? Beneath every compulsive consumption lies a spiritual or emotional need that material things cannot satisfy. Pause. Put down your fork. Ask yourself what you're truly starving for — and tend to that instead.",
    advice: "Where are you consuming more than you need?"
  },
  {
    id: "shadow-23",
    name: "Fanatic",
    number: 23,
    category: "shadow",
    keywords: ["obsessive devotion", "dogma", "closed-mindedness", "evangelism", "passion and conviction"],
    upright: "Hold your beliefs with conviction but not rigidity. Certainty is the enemy of wisdom.",
    reversed: "Passion calcified into dogma; judging those who disagree, cutting off those who think differently.",
    description: "When the Fanatic appears in a shadow reading, it reveals that your passion has calcified into dogma — you have stopped questioning, stopped listening, and stopped growing because you believe you've found the absolute truth. The shadow Fanatic can manifest in any domain: religious, political, dietary, spiritual, professional, or relational. You may be evangelising your beliefs, judging those who disagree, or cutting off relationships with anyone who doesn't share your worldview. This card warns that certainty is the enemy of wisdom. The moment you believe you have the final answer, you've stopped learning. Your blazing conviction may feel like strength, but it is actually fear — fear of complexity, ambiguity, and the possibility that you might be wrong. Hold your beliefs with passion, but hold them loosely enough that new truth can enter.",
    advice: "Where has passion become obsession?"
  },
  {
    id: "shadow-24",
    name: "Shadow Sovereign",
    number: 24,
    category: "shadow",
    keywords: ["corrupt power", "abuse of position", "entitlement", "taking without giving", "natural authority"],
    upright: "Examine how you wield the power you hold. True sovereignty is earned through service and integrity.",
    reversed: "Unchecked power corrupting a position of authority — serving self rather than those entrusted to you.",
    description: "When the Shadow Sovereign appears in a shadow reading, it exposes the corruption that comes with unchecked power. You may be in a position of authority — as a parent, manager, teacher, mentor, or leader — and using that position to serve your own interests rather than those you are responsible for. The Shadow Sovereign takes without giving, demands loyalty without earning it, and punishes dissent rather than welcoming it. This card may also reveal that you have surrendered your sovereignty to someone who wields their power over you corruptly. Ask yourself: in the hierarchies of your life, where is power flowing in unhealthy directions? True sovereignty is earned through service, wisdom, and integrity — not seized through force or manipulation.",
    advice: "Where are you abusing a position of trust or authority?"
  },
  {
    id: "shadow-25",
    name: "Orphan",
    number: 25,
    category: "shadow",
    keywords: ["abandonment wound", "chronic distrust", "not belonging", "aloneness", "independence and resilience"],
    upright: "You belong, even when it doesn't feel that way. The door is unlocked — allow yourself in.",
    reversed: "Deep abandonment wounds creating fierce independence, chronic distrust, or desperate clinging.",
    description: "When the Orphan appears in a shadow reading, it surfaces deep abandonment wounds — the core belief that you are fundamentally alone, that belonging is for others, and that anyone who gets close enough will eventually leave. The shadow Orphan may manifest as fierce independence (refusing help because asking means risking rejection), chronic distrust (testing relationships until they break), or a desperate clinging to anyone who shows kindness. You may be standing outside the golden window of your own life, watching others experience the warmth of connection while believing you are not welcome. This card gently challenges that narrative: the invisible chains keeping you outside are your own beliefs, not others' rejection. You belong. You have always belonged. The door is unlocked — you simply need to allow yourself to walk through it.",
    advice: "Where does the wound of abandonment still drive your behaviour?"
  },
  {
    id: "shadow-26",
    name: "Shadow Destroyer",
    number: 26,
    category: "shadow",
    keywords: ["nihilistic destruction", "unprocessed rage", "scorched earth", "grief beneath fire", "clearing space"],
    upright: "Examine whether your destructive impulses serve creation or chaos. Beneath the fire is grief.",
    reversed: "Raw, unprocessed rage directed outward, burning everything without discrimination or intention.",
    description: "When the Shadow Destroyer appears in a shadow reading, it reveals raw, unprocessed rage that is being directed outward — at relationships, at structures, at the self. Unlike the sacred Destroyer archetype who clears with intention, the Shadow Destroyer burns everything without discrimination. You may be in a cycle of scorched-earth behaviour: ending relationships explosively, sabotaging your own achievements, or tearing down the work of others. This destructive energy often stems from profound pain that has no other outlet — if you cannot express your agony through words or tears, you express it through devastation. This card asks you to sit with the rage rather than act on it. What is beneath the fire? Usually, it is grief. Allow yourself to grieve — and the need to burn it all will ease.",
    advice: "What are you destroying that might still hold value?"
  },
  {
    id: "shadow-27",
    name: "Predator",
    number: 27,
    category: "shadow",
    keywords: ["exploitation", "using others", "strategic manipulation", "conquest", "strategic instinct"],
    upright: "Pursue goals without treating others as prey. Genuine connection offers what no conquest can.",
    reversed: "Viewing people as resources to be used; pursuing relationships as conquests without conscience.",
    description: "When the Predator appears in a shadow reading, it confronts the uncomfortable reality that you may be viewing other people as resources to be used rather than beings to be respected. The shadow Predator is strategic, charming, and goal-oriented — qualities that serve well in their light aspect — but without conscience, they become tools of exploitation. You may be pursuing romantic interests as conquests, cultivating professional relationships purely for what they can offer, or reading people's vulnerabilities to gain advantage. This card reveals that the Predator's heart is wounded beneath the hunt: predatory behaviour often develops in those who were themselves preyed upon and resolved never to be vulnerable again. Healing begins with recognising that genuine connection offers something no conquest ever can — the experience of being truly known.",
    advice: "Where are you treating people as means to an end?"
  },
  {
    id: "shadow-28",
    name: "Slave",
    number: 28,
    category: "shadow",
    keywords: ["loss of autonomy", "subjugation", "self-enslavement", "compliance", "devotion and service"],
    upright: "Reclaim your freedom and refuse to be owned. The chains are often made of your own beliefs.",
    reversed: "Surrendering autonomy to an authority — person, institution, or belief — believing you cannot leave.",
    description: "When the Slave appears in a shadow reading, it reveals that you have surrendered your autonomy to an external authority — a person, an institution, a belief system, or an addiction. The shadow Slave has forgotten that they have a choice, living as though their compliance is mandatory rather than voluntary. You may be in a relationship, job, or system that dominates your time, energy, and identity, believing you cannot leave or change the terms. This card reveals the crucial truth: the chains that bind you are often made of your own beliefs — I can't afford to leave, They need me, This is just how it is. While real systemic oppression exists, the Slave shadow also operates internally. Examine where you have enslaved yourself through fear, habit, or the belief that you don't deserve freedom. You do.",
    advice: "Where have you surrendered your autonomy to another?"
  },
  {
    id: "shadow-29",
    name: "Phantom",
    number: 29,
    category: "shadow",
    keywords: ["invisibility", "self-erasure", "making yourself small", "not being seen", "subtlety and presence"],
    upright: "Allow yourself to be visible and take up space. You are not unseen — you are hiding.",
    reversed: "Making yourself invisible, dimming your light, moving through life like a ghost to stay safe.",
    description: "When the Phantom appears in a shadow reading, it reveals a pattern of making yourself invisible — dimming your light, minimising your presence, and moving through life like a ghost. The shadow Phantom doesn't demand attention; they erase themselves. You may be the person who sits silently in meetings, who doesn't share their work, who deflects compliments, who apologises for existing. This invisibility was likely learned as a survival strategy: in a home, school, or culture where being seen was unsafe, disappearing was the wisest choice. But what once protected you now robs you of life. This card asks: what would happen if you allowed yourself to be fully visible? To take up space without apology? Others cannot see you because you won't let them — not because you aren't worth seeing.",
    advice: "Where are you making yourself invisible?"
  },
  {
    id: "shadow-30",
    name: "Avenger",
    number: 30,
    category: "shadow",
    keywords: ["vengeful rage", "obsession with retribution", "grudges", "cycle of pain", "justice"],
    upright: "Release the need for revenge and find peace. Living well is the only revenge that actually heals.",
    reversed: "Consumed by retribution; replaying wrongs, fantasising about punishment, keeping injury alive.",
    description: "When the Avenger appears in a shadow reading, it reveals that you are consumed by the desire for retribution — replaying wrongs done to you, fantasising about justice, or actively plotting to make someone pay. The shadow Avenger believes that punishing those who hurt them will bring relief, but revenge is a hunger that feeds itself: each act of retribution demands another, trapping you in an endless cycle of pain. This card reveals the crucial truth: in seeking to wound your enemy, you are wounding yourself. The obsession with revenge keeps the original injury alive, preventing you from healing and moving forward. True justice comes not from punishment but from releasing the offender's hold on your psyche. Let go — not for their sake, but for yours. Living well is the only revenge that actually heals.",
    advice: "Where are you seeking revenge instead of healing?"
  },
  {
    id: "shadow-31",
    name: "Hoarder",
    number: 31,
    category: "shadow",
    keywords: ["clinging", "inability to let go", "fear of loss", "attachment", "appreciation and preservation"],
    upright: "Release what no longer serves you. Put something down — start with the heaviest thing.",
    reversed: "Clinging to people, beliefs, identities, and grudges that no longer serve growth out of fear.",
    description: "When the Hoarder appears in a shadow reading, it reveals an inability to let go — not just of physical possessions, but of relationships, beliefs, identities, grudges, or memories that no longer serve your growth. The shadow Hoarder clings to everything because releasing anything feels like losing a part of themselves. You may be keeping people in your life out of obligation, maintaining beliefs out of habit, or preserving routines out of fear. Every object, relationship, or idea you cling to occupies space that could be filled with something more aligned with who you are becoming. This card asks: what are you afraid will happen if you let go? The weight of everything you're carrying is immobilising you. Put something down. Start with the heaviest thing.",
    advice: "What are you holding onto out of fear rather than love?"
  },
  {
    id: "shadow-32",
    name: "Shadow Lover",
    number: 32,
    category: "shadow",
    keywords: ["obsession", "possession", "jealousy", "toxic attachment", "deep emotional capacity"],
    upright: "Love without possession or obsession. True love liberates — it doesn't imprison.",
    reversed: "Confusing intensity with intimacy, jealousy with caring, and control with commitment.",
    description: "When the Shadow Lover appears in a shadow reading, it exposes the dark side of love: obsession, possession, jealousy, and the belief that another person belongs to you. The Shadow Lover confuses intensity with intimacy, jealousy with caring, and control with commitment. You may be monitoring a partner's behaviour, becoming consumed by romantic fantasies, or believing that love should hurt. This card also reveals when you are addicted to the neurochemistry of new love, chasing the high of infatuation rather than building the deeper satisfaction of genuine partnership. True love liberates — it doesn't imprison. Examine your most intense attachment and ask: is this love, or is this need wearing love's mask?",
    advice: "Where has love become a prison for you or someone else?"
  },
  {
    id: "shadow-33",
    name: "Inner Critic",
    number: 33,
    category: "shadow",
    keywords: ["relentless self-attack", "internalised judgment", "paralysis", "harsh voice", "self-improvement drive"],
    upright: "Transform your inner critic into an inner mentor. Answer harshness with kindness.",
    reversed: "Internalised voice of harsh judgment attacking relentlessly — inherited from those who taught conditional love.",
    description: "When the Inner Critic appears in a shadow reading, it reveals that you have internalised a voice of harsh judgment that attacks you relentlessly. This voice may echo parents, teachers, bullies, or cultural standards that told you who you should be and punished you for falling short. The shadow Inner Critic doesn't motivate — it paralyses. It speaks before you attempt anything new, after every social interaction, and in every quiet moment. This card asks you to listen to the critic without believing it. Notice when it speaks. Recognise whose voice it really is. Then consciously choose to respond with the voice of an inner mentor instead — one who challenges you with compassion rather than cruelty. The transformation happens not by silencing the critic but by answering it with kindness.",
    advice: "What does your inner critic say most often? Is it true?"
  },
  {
    id: "shadow-34",
    name: "Mask",
    number: 34,
    category: "shadow",
    keywords: ["false self", "inauthenticity", "performance", "hiding", "social intelligence"],
    upright: "Remove the masks and live as your true self. Your bare face is the most beautiful version of you.",
    reversed: "Elaborate false self constructed so convincingly you've forgotten who you are beneath it.",
    description: "When the Mask appears in a shadow reading, it reveals that you have constructed such an elaborate false self that you may no longer know who you really are beneath it. The shadow Mask develops when authenticity was punished or unsupported: you learned that your real self wasn't acceptable, so you created a more palatable version. Over time, the mask became so convincing that you forgot it was a mask at all. You may be performing confidence when you feel terrified, cheerfulness when you feel devastated, or indifference when you feel deeply. This card asks: if every mask were removed, who would remain? Your bare face — vulnerable, imperfect, real — is the most beautiful and magnetic version of you. Let it be seen.",
    advice: "Which mask do you wear most often, and what does it protect?"
  },
  {
    id: "shadow-35",
    name: "Shadow Hermit",
    number: 35,
    category: "shadow",
    keywords: ["extreme isolation", "withdrawal", "avoidance of connection", "self-imposed exile", "deep inner life"],
    upright: "Distinguish between sacred solitude and fearful isolation. The door is unlocked — open it.",
    reversed: "Withdrawal from the world has become harmful isolation — a fortress of aloneness built from fear.",
    description: "When the Shadow Hermit appears in a shadow reading, it reveals that your withdrawal from the world has gone beyond healthy solitude into harmful isolation. The shadow Hermit has built a fortress of aloneness — not to find wisdom, but to avoid the pain of connection. You may have been hurt so deeply that the risk of human interaction feels too great, or you may have convinced yourself that you are simply an introvert when you are actually terrified of vulnerability. This card draws attention to the unlocked door: your isolation is self-imposed. No one is keeping you inside but you. While solitude can be nourishing, extended isolation starves the parts of you that can only grow through connection. When did your solitude stop feeling like a choice and start feeling like a sentence? It may be time to open the door.",
    advice: "Is your aloneness nourishing you or starving you?"
  },
  {
    id: "shadow-36",
    name: "Outcast",
    number: 36,
    category: "shadow",
    keywords: ["exile", "not belonging", "pre-emptive rejection", "outsider identity", "uniqueness and independence"],
    upright: "Your difference is your gift — find your tribe. The belonging you seek requires courage to approach.",
    reversed: "Deep wound of not belonging carried as permanent identity; pre-emptively rejecting before being rejected.",
    description: "When the Outcast appears in a shadow reading, it surfaces the deep wound of not belonging — the feeling that you are fundamentally different from others in a way that makes connection impossible. The shadow Outcast may have been bullied, excluded, or marginalised in formative years, and carries this experience as a permanent identity: I am the one who doesn't fit. You may be pre-emptively rejecting groups before they can reject you, savouring your outsider status as a form of protection, or genuinely believing that no community, family, or partnership could truly accept you. This card reveals that the circle of belonging has an open space shaped exactly like you — your difference is not what excludes you; it's what the circle needs. The belonging you seek requires the courage to approach.",
    advice: "Where do you feel you don't belong? Is that story true?"
  },
  {
    id: "shadow-37",
    name: "Seducer",
    number: 37,
    category: "shadow",
    keywords: ["using charm to control", "manipulation through magnetism", "false intimacy", "performance", "charisma and magnetism"],
    upright: "Attract through authenticity, not manipulation. Let people choose you based on truth.",
    reversed: "Using charisma, beauty, or charm strategically to gain power, compliance, or resources.",
    description: "When the Seducer appears in a shadow reading, it reveals that you are using your charisma, beauty, or charm as tools of manipulation rather than genuine connection. The shadow Seducer knows exactly how to make people feel special, desired, or needed — but this performance is strategic, designed to gain power, resources, or compliance. You may be flirting to get what you want, using emotional intimacy as currency, or deploying your magnetism to distract from your true intentions. This card asks you to examine the gap between what you project and what you intend. Seduction becomes shadow when it serves ego rather than genuine attraction, when it takes without reciprocating, or when it leaves a trail of people who feel used after the spell breaks. Your charisma is real — but wielding it with integrity means letting people choose you based on truth, not enchantment.",
    advice: "Where do you use charm as a tool for control?"
  },
  {
    id: "shadow-38",
    name: "Cynic",
    number: 38,
    category: "shadow",
    keywords: ["bitter disbelief", "hopelessness", "distrust", "preemptive rejection", "critical thinking"],
    upright: "Protect your critical mind without killing your hope. Your wilted dreams could still bloom.",
    reversed: "Healthy scepticism curdled into bitter disbelief; trusting nothing, dismissing hope as naivety.",
    description: "When the Cynic appears in a shadow reading, it reveals that your healthy scepticism has curdled into bitter disbelief. The shadow Cynic trusts nothing and no one, dismissing hope as naivety, optimism as delusion, and vulnerability as weakness. You may have been disappointed so many times that protecting yourself from further disappointment has become your primary orientation to life. But cynicism doesn't protect you — it isolates you. By refusing to believe anything good is genuine, you preemptively reject the very things that could heal you: love, trust, possibility, joy. This card asks: what happened to the part of you that once believed? It hasn't died — it's hiding behind the cynicism, too afraid to emerge. Your wilted dreams could still bloom. You just have to stop refusing to water them.",
    advice: "Where has healthy scepticism become toxic cynicism?"
  },
  {
    id: "shadow-39",
    name: "Puppet",
    number: 39,
    category: "shadow",
    keywords: ["being controlled", "loss of will", "conditioned choices", "surrendered autonomy", "cooperation"],
    upright: "Cut the strings and move under your own power. Liberation requires no permission.",
    reversed: "Surrendering will to external forces — moving through life according to someone else's choreography.",
    description: "When the Puppet appears in a shadow reading, it reveals that you have surrendered your will to an external force — a person, institution, ideology, or habit — and are moving through life according to someone else's choreography. The shadow Puppet may not even recognise their lack of autonomy: you may believe your opinions are your own when they're inherited, your choices are free when they're conditioned, or your lifestyle is chosen when it's prescribed. This card asks you to trace the strings: who decides how you spend your time? Whose approval governs your decisions? What beliefs are you holding that you never actually chose? The power to cut the strings has always been yours. Liberation doesn't require permission from whoever holds the other end. It simply requires the courage to move under your own power.",
    advice: "Who or what is pulling your strings?"
  },
  {
    id: "shadow-40",
    name: "Shadow Warrior",
    number: 40,
    category: "shadow",
    keywords: ["destructive aggression", "perpetual combat", "hypervigilance", "seeing threats everywhere", "inner strength"],
    upright: "Not everything is a battle — choose your wars wisely. Some battles end through laying down arms.",
    reversed: "Stuck in combat mode so long you've forgotten how to stand down; treating every interaction as a threat.",
    description: "When the Shadow Warrior appears in a shadow reading, it reveals that you have been in combat mode for so long that you've forgotten how to stand down. The shadow Warrior attacks allies and enemies alike, seeing threats everywhere, interpreting every interaction as a challenge, and responding to vulnerability with aggression. You may be fighting battles that don't exist, escalating minor disagreements into wars, or treating every relationship as a competition. This constant state of readiness is exhausting your body, mind, and spirit. The dark armour you wear was once necessary — it protected you during genuinely dangerous times — but continuing to wear it now prevents you from experiencing peace, tenderness, or rest. Not everything is a threat. Not everyone is an enemy. Some battles end not through victory, but through the warrior's choice to lay down arms.",
    advice: "Where are you fighting when you should be healing?"
  },
  {
    id: "shadow-41",
    name: "Envier",
    number: 41,
    category: "shadow",
    keywords: ["jealousy", "resentment", "comparison", "diminished by others' success", "aspiration and ambition"],
    upright: "Let others' success inspire rather than diminish you. Envy is a compass pointing to your unlived potential.",
    reversed: "Measuring worth against others' accomplishments, struggling to celebrate others' victories.",
    description: "When the Envier appears in a shadow reading, it reveals that you are measuring your worth against others' accomplishments and finding yourself lacking. The shadow Envier scrolls through others' highlight reels feeling diminished, struggles to celebrate friends' victories, and interprets others' success as evidence of their own failure. This card reveals the crucial insight of envy: what you envy in others is precisely what wants to be expressed through you. Envy is not a character flaw — it is a compass pointing toward your own unlived potential. Instead of resenting others for having what you desire, use that feeling as information. What specifically triggers your envy? That is what you are being called to develop, create, or embody in your own unique way.",
    advice: "Whose success triggers resentment in you? What does that reveal?"
  },
  {
    id: "shadow-42",
    name: "Procrastinator",
    number: 42,
    category: "shadow",
    keywords: ["chronic avoidance", "paralysis", "productive avoidance", "delay", "discernment about timing"],
    upright: "Start before you're ready — readiness is a myth. Start messy. Start scared. Start now.",
    reversed: "Delays rooted in fear management, not time management; waiting for the perfect moment that never comes.",
    description: "When the Procrastinator appears in a shadow reading, it reveals that your delays are not about time management — they are about fear management. You are not procrastinating because you're lazy or disorganised; you are procrastinating because the task triggers a deeper anxiety: fear of failure, fear of success, fear of judgment, or fear of the unknown. The shadow Procrastinator has perfected the art of productive avoidance — keeping busy with smaller tasks while the important work remains untouched. Opportunities have expiration dates, and the perfect moment you're waiting for will never arrive. Start messy. Start scared. Start with the smallest possible step. The Procrastinator's greatest lie is I'll do it tomorrow. Tomorrow is just today's fear, postponed.",
    advice: "What are you putting off, and what are you actually afraid of?"
  },
  {
    id: "shadow-43",
    name: "People Pleaser",
    number: 43,
    category: "shadow",
    keywords: ["self-abandonment", "loss of identity", "approval-seeking", "saying yes when no", "generosity and attunement"],
    upright: "You cannot pour from an empty cup. Stop bending. Stand straight.",
    reversed: "Systematically abandoning own needs, opinions, and identity to maintain universal approval.",
    description: "When the People Pleaser appears in a shadow reading, it reveals that you have made others' comfort your primary purpose, systematically abandoning your own needs, opinions, and identity in the process. The shadow People Pleaser says yes when they mean no, laughs at jokes that aren't funny, and agrees with views they don't hold — all to maintain others' approval. This pattern often originates in childhood, where love was conditional on compliance and the child learned that their authentic self was too much, too difficult, or too inconvenient. This card asks you to count the cost of universal likability: what have you lost? Your opinions? Your boundaries? Your sense of self? Someone who loves you only when you perform agreeableness doesn't love you — they love the performance. Stop bending. Stand straight.",
    advice: "Whose approval are you sacrificing yourself for?"
  },
  {
    id: "shadow-44",
    name: "Projector",
    number: 44,
    category: "shadow",
    keywords: ["projection", "blaming others", "disowned traits", "mirror of self", "perceptive awareness"],
    upright: "What you see in others lives within you. Reclaim the energy wasted on judging others.",
    reversed: "Attributing your own unacceptable traits to others; criticising externally what you refuse to see internally.",
    description: "When the Projector appears in a shadow reading, it asks you to consider that the qualities you most despise in others may be disowned aspects of yourself. Projection is one of the ego's most powerful defence mechanisms: by attributing your own unacceptable traits to others, you can criticise them externally rather than confronting them internally. The person who infuriates you may be showing you something you refuse to see in yourself. This doesn't mean you are identical to them — but the intensity of your reaction suggests a resonance. This card is both humbling and liberating: humbling because it asks you to own your shadow, liberating because once you recognise projection, you reclaim the energy wasted on judging others. The shadow you see in the mirror is yours to integrate.",
    advice: "What quality in others irritates you most? Do you carry it too?"
  }
];

export const archetypeCards: TarotCard[] = [
  {
    id: "archetype-1",
    name: "Hero",
    number: 1,
    category: "archetype",
    keywords: ["courage", "perseverance", "rising to challenges", "bravery", "strength"],
    upright: "Embrace your inner strength and rise to challenges. True courage is moving forward despite fear.",
    reversed: "Fear of failure causing you to play small, hide behind excuses, or refuse to show vulnerability.",
    description: "When the Hero appears in a shadow reading, it reveals that you are avoiding a challenge that life is calling you toward. You may be shrinking from your own potential, letting fear of failure paralyse your action. The Hero in shadow asks: where are you playing small? Perhaps you are hiding behind excuses, waiting for the right moment, or convincing yourself the stakes are too high. This card urges you to recognise that true courage is not the absence of fear — it is moving forward despite it. The shadow Hero may also indicate an over-identification with strength, where you refuse to show vulnerability or ask for help, believing you must conquer everything alone. Examine where pride or fear is blocking your path and take one brave step forward today.",
    advice: "Identify one area where fear has held you back. How can you act despite it?"
  },
  {
    id: "archetype-2",
    name: "Sage",
    number: 2,
    category: "archetype",
    keywords: ["wisdom", "insight", "truth-seeking", "inner knowledge", "intuition"],
    upright: "Trust your intuition and inner knowledge. Wisdom arises from feeling, not only from knowing.",
    reversed: "Intellectual arrogance and overthinking blocking emotional intelligence and genuine understanding.",
    description: "When the Sage appears in a shadow reading, it signals that your intellect may be working against you. You could be overthinking, analysing situations into paralysis, or using knowledge as a shield to avoid emotional vulnerability. The shadow Sage warns against intellectual arrogance — the belief that you already know the answer and therefore don't need to listen, learn, or feel. You may be dismissing others' perspectives, clinging to outdated beliefs, or confusing information with wisdom. This card invites you to soften your mind, reconnect with your intuition, and accept that some of life's deepest truths cannot be reasoned — they must be felt. Ask yourself where you are substituting thinking for genuine understanding.",
    advice: "What truth are you avoiding? How can you face it?"
  },
  {
    id: "archetype-3",
    name: "Creator",
    number: 3,
    category: "archetype",
    keywords: ["imagination", "innovation", "self-expression", "creativity", "manifestation"],
    upright: "Use your creativity to shape reality. The act of creation itself is the healing.",
    reversed: "Procrastination and fear of judgment blocking creative expression and unexpressed potential.",
    description: "When the Creator appears in a shadow reading, it reveals a deep creative block rooted in fear — fear of judgment, fear of imperfection, or fear that your expression isn't worthy. You may be procrastinating on meaningful projects, distracting yourself with busywork, or abandoning ideas before they take form. The shadow Creator also points to the pain of unexpressed potential: a part of you knows you have something important to bring into the world, but self-doubt keeps it locked inside. This card asks you to create without attachment to outcome. Let go of perfectionism and the need for external validation. The act of creation itself is the healing — not the applause that follows.",
    advice: "What creative project have you postponed? Start it today."
  },
  {
    id: "archetype-4",
    name: "Explorer",
    number: 4,
    category: "archetype",
    keywords: ["freedom", "adventure", "curiosity", "expansion", "discovery"],
    upright: "Seek new experiences and expand your horizons. True exploration begins within.",
    reversed: "Restlessness and compulsive novelty-seeking used as escape from intimacy and inner work.",
    description: "When the Explorer appears in a shadow reading, it suggests you may be running rather than seeking. There is a restlessness driving you — a compulsive need for novelty that prevents you from putting down roots or committing deeply to anything. The shadow Explorer uses freedom as an escape from intimacy, responsibility, or inner work. You may be constantly seeking the next adventure, relationship, or opportunity, never staying long enough to face what arises when the excitement fades. This card asks: what are you fleeing from? True exploration begins within. Before you seek another horizon, examine what you're avoiding in the landscape of your own heart.",
    advice: "Where could you step outside your comfort zone?"
  },
  {
    id: "archetype-5",
    name: "Lover",
    number: 5,
    category: "archetype",
    keywords: ["connection", "intimacy", "emotional depth", "devotion", "passion"],
    upright: "Open your heart and nurture meaningful relationships. Healthy love requires two whole individuals.",
    reversed: "Over-attachment, codependency, and fear of abandonment driving destructive relationship patterns.",
    description: "When the Lover appears in a shadow reading, it reveals patterns of over-attachment, codependency, or emotional enmeshment. You may be losing yourself in relationships, defining your worth through another person's affection, or clinging to connections that no longer serve your growth. The shadow Lover can also indicate a fear of abandonment so deep that you tolerate mistreatment or suppress your own needs to maintain a bond. Conversely, it may point to a heart so wounded that you have shut down entirely, refusing intimacy to avoid pain. This card asks you to examine your relationship patterns honestly. Healthy love requires two whole individuals — not two halves seeking completion in each other.",
    advice: "Reflect on one relationship that needs more empathy."
  },
  {
    id: "archetype-6",
    name: "Caregiver",
    number: 6,
    category: "archetype",
    keywords: ["nurturing", "support", "compassion", "generosity", "service"],
    upright: "Offer help selflessly, but protect your own energy. Your healing begins when you turn nurturing inward.",
    reversed: "Self-neglect disguised as generosity; using care-giving to feel needed, worthy, or in control.",
    description: "When the Caregiver appears in a shadow reading, it exposes a pattern of self-neglect disguised as generosity. You may be giving so much to others that you have nothing left for yourself — and you may secretly resent it. The shadow Caregiver uses helping others as a way to feel needed, worthy, or in control, often avoiding their own pain by focusing on everyone else's. This card warns that martyrdom is not love; it is a transaction where you trade your wellbeing for a sense of purpose. Ask yourself: are you caring for others because it genuinely fulfils you, or because you don't know who you are without someone to save? Your healing begins when you turn that nurturing energy inward.",
    advice: "Where do you need to set healthy boundaries?"
  },
  {
    id: "archetype-7",
    name: "Ruler",
    number: 7,
    category: "archetype",
    keywords: ["leadership", "responsibility", "structure", "authority", "governance"],
    upright: "Lead wisely and inspire through action. True sovereignty comes from inner security.",
    reversed: "Controlling behaviour stemming from deep insecurity; micromanaging from fear of losing control.",
    description: "When the Ruler appears in a shadow reading, it reveals a need for control that stems from deep insecurity. You may be micromanaging situations, people, or outcomes because trusting the unknown feels unbearable. The shadow Ruler mistakes domination for leadership and rigidity for strength. This pattern often masks a fear that without constant oversight, everything will fall apart — including your sense of self. You may also be wielding authority to compensate for areas of life where you feel powerless. This card challenges you to examine where control is actually limiting your growth and the growth of those around you. True sovereignty comes from inner security, not external command.",
    advice: "How can you lead without dominating?"
  },
  {
    id: "archetype-8",
    name: "Magician",
    number: 8,
    category: "archetype",
    keywords: ["transformation", "manifestation", "insight", "alchemy", "power"],
    upright: "Use your talents to create positive change. The Magician's true power lies in integrity.",
    reversed: "Using charm and strategy to manipulate outcomes; performing transformation rather than living it.",
    description: "When the Magician appears in a shadow reading, it warns that your considerable talents may be directed toward manipulation rather than genuine creation. You might be using charm, persuasion, or strategic behaviour to control outcomes, bending situations to your will without regard for others' autonomy. The shadow Magician is the trickster who justifies deception as cleverness. This card also reveals when you are using spiritual or intellectual concepts to bypass emotional truth — performing transformation rather than living it. Ask yourself: are your intentions transparent? Are you manifesting from a place of integrity or ego? The Magician's true power lies in alignment between intention, action, and truth.",
    advice: "How can you manifest with integrity?"
  },
  {
    id: "archetype-9",
    name: "Warrior",
    number: 9,
    category: "archetype",
    keywords: ["discipline", "courage", "protection", "strength", "honour"],
    upright: "Stand firm for what you believe in. The true Warrior knows when to lay down the sword.",
    reversed: "Misdirected aggression and combative stance; being at war with self and others out of fear.",
    description: "When the Warrior appears in a shadow reading, it exposes misdirected aggression or a combative stance toward life. You may be approaching every situation as a battle — defending, attacking, or bracing for conflict even when none exists. The shadow Warrior fights out of fear rather than principle, confusing aggression with strength and stubbornness with discipline. This card may also indicate that you are at war with yourself — punishing your body, pushing past your limits, or refusing to rest because you equate stillness with weakness. Examine where your fighting energy is causing harm rather than protection. The true Warrior knows when to lay down the sword and when to draw it.",
    advice: "Where can you show disciplined courage today?"
  },
  {
    id: "archetype-10",
    name: "Healer",
    number: 10,
    category: "archetype",
    keywords: ["restoration", "empathy", "balance", "wholeness", "compassion"],
    upright: "Facilitate healing in yourself and others. You must honestly tend to your own wounds first.",
    reversed: "Absorbing others' pain as your own; using the healer role to avoid addressing personal wounds.",
    description: "When the Healer appears in a shadow reading, it reveals that you may be absorbing others' pain as your own, losing your boundaries in the process of helping. The shadow Healer becomes so enmeshed with others' suffering that they cannot distinguish their own emotions from those they are trying to heal. You may also be using the role of healer to avoid addressing your own wounds — it is easier to focus on fixing others than to sit with your own brokenness. This card warns against the wounded healer trap: offering medicine you haven't taken yourself. Before you can truly facilitate healing for others, you must honestly confront and tend to your own unresolved pain.",
    advice: "How can you heal without losing yourself?"
  },
  {
    id: "archetype-11",
    name: "Teacher",
    number: 11,
    category: "archetype",
    keywords: ["knowledge", "guidance", "mentoring", "wisdom", "sharing"],
    upright: "Share your wisdom generously. The wisest teachers remain eternal students.",
    reversed: "Lecturing rather than listening; using knowledge to feel superior, refusing to be a student.",
    description: "When the Teacher appears in a shadow reading, it suggests you may be lecturing rather than listening, imposing your worldview rather than genuinely guiding. The shadow Teacher assumes they always know best, shutting down curiosity in favour of certainty. You may be offering unsolicited advice, correcting others without being asked, or using knowledge as a way to feel superior. This card also warns against refusing to be a student — when you believe you have nothing left to learn, growth stops. Examine whether your teaching comes from genuine care or from a need to be seen as the authority. The wisest teachers remain eternal students.",
    advice: "Who could benefit from your guidance today?"
  },
  {
    id: "archetype-12",
    name: "Visionary",
    number: 12,
    category: "archetype",
    keywords: ["future-focused", "innovation", "foresight", "possibility", "inspiration"],
    upright: "Imagine possibilities and take steps toward them. Ground your vision with one concrete step today.",
    reversed: "So fixated on the future you've lost touch with the present; vision used as escapism.",
    description: "When the Visionary appears in a shadow reading, it reveals that you may be so fixated on the future that you have lost touch with the present. The shadow Visionary lives in a world of ideas and possibilities without ever grounding them into reality. You may be constantly planning, dreaming, or reinventing your life direction without following through on anything. This card warns against using vision as escapism — creating elaborate futures in your mind to avoid dealing with the messiness of now. It may also indicate that your ideals have become rigid expectations that leave you perpetually dissatisfied with reality. Ground your vision by taking one concrete step today.",
    advice: "What vision inspires your action now?"
  },
  {
    id: "archetype-13",
    name: "Artist",
    number: 13,
    category: "archetype",
    keywords: ["emotional expression", "beauty", "inspiration", "creation", "authenticity"],
    upright: "Express your inner world through creation. Authentic expression is always more powerful than polished silence.",
    reversed: "Deep self-doubt about creative worth; suppressing emotions rather than channelling them.",
    description: "When the Artist appears in a shadow reading, it exposes deep self-doubt about your creative worth. You may be comparing yourself to others, dismissing your own expression as inadequate, or waiting until you feel good enough to share your work. The shadow Artist is paralysed by the gap between their inner vision and outer execution. This card also reveals when you are suppressing emotions rather than channelling them — when feelings become so overwhelming that you shut down rather than create. Your unexpressed emotions are weighing on your spirit. This card urges you to create imperfectly, to express what's inside without judgment, knowing that authentic expression, however raw, is always more powerful than polished silence.",
    advice: "Create something today, however small."
  },
  {
    id: "archetype-14",
    name: "Guardian",
    number: 14,
    category: "archetype",
    keywords: ["safety", "boundaries", "vigilance", "protection", "discernment"],
    upright: "Protect yourself and those you care about. True guardianship protects without confining.",
    reversed: "Protective instincts becoming a prison; hypervigilance preventing growth for self and others.",
    description: "When the Guardian appears in a shadow reading, it reveals that your protective instincts have become a prison — either for yourself or for those you love. You may be so focused on preventing harm that you are preventing growth. The shadow Guardian builds walls so high that nothing can hurt them, but nothing can reach them either. This card may indicate hypervigilance, an inability to trust, or a controlling need to keep loved ones safe at the expense of their freedom. Ask yourself: are your boundaries protecting you or isolating you? Is your watchfulness born of wisdom or anxiety? True guardianship protects without confining and sets boundaries that create safety, not cages.",
    advice: "Where do you need to set boundaries?"
  },
  {
    id: "archetype-15",
    name: "Seeker",
    number: 15,
    category: "archetype",
    keywords: ["spiritual growth", "quest", "curiosity", "inner truth", "searching"],
    upright: "Pursue inner truth and self-understanding. The answer you seek is already within — stop running.",
    reversed: "Spiritual quest becoming another form of avoidance; seeking without integrating what you've already found.",
    description: "When the Seeker appears in a shadow reading, it suggests your spiritual quest has become another form of avoidance. You may be endlessly searching — consuming teachings, attending workshops, reading books — without ever integrating what you have already learned. The shadow Seeker uses the journey as a destination, never arriving because arriving would mean facing what you have been seeking to escape. This card warns against spiritual bypassing: using spiritual concepts to avoid uncomfortable human emotions. You don't need another course, another teacher, or another revelation. You need to sit with what you already know and let it transform you. The answer you seek is already within; stop running long enough to hear it.",
    advice: "What question do you need to explore now?"
  },
  {
    id: "archetype-16",
    name: "Child",
    number: 16,
    category: "archetype",
    keywords: ["curiosity", "innocence", "wonder", "playfulness", "beginner's mind"],
    upright: "Rekindle joy and playfulness. Honour your inner child while showing up as a responsible adult.",
    reversed: "Emotional immaturity and refusal to take responsibility; unresolved childhood wounds driving adult behaviour.",
    description: "When the Child appears in a shadow reading, it reveals patterns of emotional immaturity or a refusal to take responsibility for your adult life. You may be avoiding grown-up decisions, relying on others to manage the complexities you find overwhelming, or reacting disproportionately when life doesn't go your way. The shadow Child can also indicate unresolved childhood wounds that are running your adult behaviour — reactions that feel outsized because they belong to a younger version of you. This card invites compassion: acknowledge the wounded child within, but don't let them drive the car. You can honour your inner child's need for play and wonder while still showing up as a responsible, mature adult.",
    advice: "How can you play or experiment today?"
  },
  {
    id: "archetype-17",
    name: "Alchemist",
    number: 17,
    category: "archetype",
    keywords: ["transmutation", "pain into wisdom", "transformation", "inner work", "gold from darkness"],
    upright: "Transform your wounds into gold. Allow the dark liquid its time in the crucible.",
    reversed: "Rushing transformation, skipping difficult stages, using spiritual language to bypass raw emotion.",
    description: "When the Alchemist appears in a shadow reading, it reveals that you may be rushing the process of transformation, trying to skip the difficult stages of inner work and jump straight to enlightenment. The shadow Alchemist wants the gold without enduring the fire. You may be reframing trauma prematurely — telling yourself you've learned the lesson before you've actually felt the pain. Spiritual bypassing is the Alchemist's greatest trap: using spiritual language to avoid raw human emotion. This card also warns against the temptation to fix everything, believing that every wound must be immediately transmuted into wisdom. Some things need to be grieved, not alchemised. Allow the dark liquid its time in the crucible. True transformation cannot be hurried.",
    advice: "What painful experience can you reframe as a lesson?"
  },
  {
    id: "archetype-18",
    name: "Mother",
    number: 18,
    category: "archetype",
    keywords: ["unconditional nurturing", "fertility", "creation", "nourishment", "letting go"],
    upright: "Nurture life with love and appropriate space. True nurturing includes letting go.",
    reversed: "Smothering love controlling under guise of care, or deep mother wound manifesting as compulsive mothering.",
    description: "When the Mother appears in a shadow reading, it exposes wounds around nurturing — either giving too much or receiving too little. The shadow Mother may manifest as smothering love that controls under the guise of care, refusing to let those you love grow, fail, or individuate. Alternatively, it may reveal a deep mother wound: the ache of not having been adequately nurtured yourself, which now manifests as difficulty accepting care, an inability to self-soothe, or a compulsive need to mother everyone around you to compensate for what you never received. This card asks you to examine your relationship with nurturing honestly. Are you mothering from love or from fear? Healing the Mother archetype means learning that true nurturing includes letting go.",
    advice: "How do you nurture yourself and others? Is it balanced?"
  },
  {
    id: "archetype-19",
    name: "Father",
    number: 19,
    category: "archetype",
    keywords: ["structure", "guidance", "provision", "authority", "masculine energy"],
    upright: "Provide structure with warmth and presence. True authority balances firmness with tenderness.",
    reversed: "Authoritarian control or emotional absence leaving wounds around authority and masculine energy.",
    description: "When the Father appears in a shadow reading, it illuminates wounds related to authority, structure, and masculine energy. The shadow Father manifests in two extremes: the authoritarian who rules through fear, imposing rigid expectations and conditional love, or the absent father who withdraws emotionally or physically, leaving a void where guidance should be. You may be carrying unresolved pain from your relationship with your own father or father figures, which now colours how you relate to authority, discipline, and masculine energy in all its forms. This card asks: are you rebelling against structure because it was once used to control you? Or are you imposing structure because chaos terrifies you? Healing the Father archetype means finding the balance between firmness and tenderness, authority and warmth.",
    advice: "What does healthy authority look like in your life?"
  },
  {
    id: "archetype-20",
    name: "Mystic",
    number: 20,
    category: "archetype",
    keywords: ["divine connection", "transcendence", "mystery", "sacred awareness", "presence"],
    upright: "Honour the sacred in everyday life. True mysticism sees the divine within it, not above it.",
    reversed: "Spiritual pursuits becoming escape from practical responsibilities and messiness of human relationships.",
    description: "When the Mystic appears in a shadow reading, it warns that your spiritual pursuits may have become an escape from the demands of earthly existence. The shadow Mystic floats above life rather than inhabiting it, using meditation, prayer, or spiritual practice as a way to avoid practical responsibilities, emotional engagement, or the messiness of human relationships. You may have cultivated an identity around being above mundane concerns, but this spiritual superiority is itself a shadow. This card reminds you that true mysticism is not about leaving the world — it is about seeing the divine within it. The sacred exists in doing the dishes, in difficult conversations, in paying your bills. Come down from the lotus and walk the earth with your eyes still open to wonder.",
    advice: "Where do you experience the divine in ordinary moments?"
  },
  {
    id: "archetype-21",
    name: "Trickster",
    number: 21,
    category: "archetype",
    keywords: ["humour", "disruption", "breaking conventions", "irreverence", "revealing truth"],
    upright: "Use humour and disruption to reveal hidden truths. True trickster energy disrupts to reveal.",
    reversed: "Humour masking pain; irreverence avoiding depth; chaos without constructive purpose.",
    description: "When the Trickster appears in a shadow reading, it reveals that your humour may be masking pain, your irreverence may be avoiding depth, or your disruptive energy may be creating chaos without constructive purpose. The shadow Trickster uses jokes to deflect vulnerability, pranks to express suppressed anger, and cleverness to avoid genuine emotional engagement. You may be the person who always lightens the mood — but at the cost of never allowing difficult feelings to be fully expressed. This card also warns against self-deception through rationalisation: the Trickster can convince you that your avoidance is actually wisdom, your fear is actually discernment. Examine where your wit serves as armour. True trickster energy disrupts to reveal — it doesn't destroy to escape.",
    advice: "Where could playful irreverence serve your growth?"
  },
  {
    id: "archetype-22",
    name: "Storyteller",
    number: 22,
    category: "archetype",
    keywords: ["narrative", "meaning-making", "legacy", "truth", "rewriting"],
    upright: "Tell your story with honesty and purpose. You have the power to rewrite what no longer serves.",
    reversed: "Narratives distorted by ego; playing permanent hero or victim; imprisoned by your own story.",
    description: "When the Storyteller appears in a shadow reading, it reveals that the narratives you've constructed about your life may be limiting rather than liberating you. The shadow Storyteller distorts truth to serve the ego — embellishing victories, minimising responsibility, casting yourself as either permanent hero or permanent victim. You may be so attached to your story that you cannot see beyond it, living as though the plot was written long ago and cannot be changed. This card asks: are your stories serving you or imprisoning you? Every narrative you repeat reinforces a belief, and some of those beliefs may be outdated. You have the power to rewrite your story — not by fabricating a false one, but by choosing which truths to emphasise and which chapters to close.",
    advice: "What story are you telling yourself about your life? Is it true?"
  },
  {
    id: "archetype-23",
    name: "Builder",
    number: 23,
    category: "archetype",
    keywords: ["foundation", "creation", "patience", "structure", "intention"],
    upright: "Lay strong foundations and build with intention. Sometimes the most courageous act is to reassess.",
    reversed: "Obsession with structure and plans becoming suffocating; building the wrong thing to wrong specifications.",
    description: "When the Builder appears in a shadow reading, it exposes an obsession with structure that has become suffocating. The shadow Builder cannot tolerate uncertainty or organic development — everything must follow the plan, the blueprint, the schedule. You may be so focused on building the future that you cannot enjoy the present, or so attached to your vision that you cannot adapt when circumstances change. This card also reveals when you are building the wrong thing entirely — constructing a life, career, or relationship based on external expectations rather than inner truth. Before you lay another brick, ask yourself: is this structure aligned with who I am becoming, or with who I was told to be? Sometimes the most courageous act is to stop building and reassess the foundation.",
    advice: "What foundation are you building in your life right now?"
  },
  {
    id: "archetype-24",
    name: "Mediator",
    number: 24,
    category: "archetype",
    keywords: ["harmony", "balance", "diplomacy", "bridge-building", "conflict resolution"],
    upright: "Seek peace through understanding, not avoidance. True peace sometimes requires difficult conversations.",
    reversed: "Pursuit of peace becoming self-abandonment; suppressing own needs, opinions, and boundaries for harmony.",
    description: "When the Mediator appears in a shadow reading, it reveals that your pursuit of peace has become a form of self-abandonment. The shadow Mediator avoids conflict at all costs, suppressing their own needs, opinions, and boundaries to maintain harmony. You may be so skilled at seeing all sides that you've lost touch with your own perspective. This pattern often creates a false peace — the surface appears calm while resentment, unexpressed anger, and unmet needs churn beneath. This card asks you to examine whether you are creating genuine harmony or merely preventing the discomfort of disagreement. Sometimes true peace requires the courage to have difficult conversations, to take a stand, to risk displeasing others. A mediator who has no position of their own is not a bridge — they are a doormat.",
    advice: "Where are you avoiding necessary conflict?"
  },
  {
    id: "archetype-25",
    name: "Hermit",
    number: 25,
    category: "archetype",
    keywords: ["solitude", "introspection", "inner wisdom", "retreat", "lantern-bearer"],
    upright: "Retreat with purpose, then return with insight. The lantern is lit not just for your path.",
    reversed: "Solitude serving isolation rather than wisdom; withdrawal feeding fear of vulnerability.",
    description: "When the Hermit appears in a shadow reading, it asks you to examine whether your solitude is serving wisdom or feeding isolation. The shadow Hermit withdraws not to gain clarity but to avoid the vulnerability of human connection. You may be telling yourself that you prefer to be alone, but beneath that preference lies a fear of being seen, rejected, or hurt. Extended isolation can feel safe but becomes a prison where your only company is your own unchallenged thoughts. This card reminds you that the Hermit's journey always includes a return — the lantern is lit not just for your own path but to guide others. If you have been withdrawn for too long, it may be time to descend the mountain and share what you've discovered in the quiet.",
    advice: "Do you need solitude right now, or are you hiding?"
  },
  {
    id: "archetype-26",
    name: "Oracle",
    number: 26,
    category: "archetype",
    keywords: ["intuition", "prophecy", "inner knowing", "guidance", "foresight"],
    upright: "Trust your deep knowing while staying grounded. True intuition is quiet, clear, and devoid of ego.",
    reversed: "Mistaking anxiety for intuition; spiritual inflation; projecting personal bias as divine guidance.",
    description: "When the Oracle appears in a shadow reading, it warns that the line between intuition and projection has become blurred. The shadow Oracle mistakes anxiety for intuition, fear for premonition, and personal bias for divine guidance. You may be making decisions based on feelings that are actually unprocessed emotions, or claiming intuitive authority to avoid the harder work of rational examination. This card also reveals spiritual inflation — the belief that you have special access to truth that others lack. True intuition is quiet, clear, and devoid of ego. It doesn't need to convince or perform. Examine your inner knowing honestly: is it arising from stillness, or from the noise of your wounds? Ground your gifts in humility, and your visions will serve rather than mislead.",
    advice: "What is your intuition telling you right now?"
  },
  {
    id: "archetype-27",
    name: "Pioneer",
    number: 27,
    category: "archetype",
    keywords: ["innovation", "trail-blazing", "first steps", "courage", "leadership"],
    upright: "Break new ground with courage and discernment. True pioneers build roads others can walk.",
    reversed: "Drive to forge new paths fuelled by inability to collaborate; dismissing existing wisdom as irrelevant.",
    description: "When the Pioneer appears in a shadow reading, it reveals that your drive to forge new paths may be fuelled by an inability to follow, collaborate, or learn from existing wisdom. The shadow Pioneer dismisses what came before, believing that only the new has value. You may be reinventing wheels, ignoring mentors, or charging ahead without adequate preparation. This card also warns against the loneliness of always being first — the Pioneer who cannot work within existing structures may find themselves permanently on the frontier, unable to build lasting community or institutions. Ask yourself: is your pioneering spirit serving innovation, or is it an allergy to belonging? True pioneers build roads that others can walk — not paths that only they can navigate.",
    advice: "Where are you being called to lead the way?"
  },
  {
    id: "archetype-28",
    name: "Shapeshifter",
    number: 28,
    category: "archetype",
    keywords: ["adaptability", "fluidity", "transformation", "flexibility", "resilience"],
    upright: "Adapt without losing your core self. Adaptability is a gift; self-erasure is a wound.",
    reversed: "Skilled at adapting to others' expectations to the point of losing touch with authentic self.",
    description: "When the Shapeshifter appears in a shadow reading, it reveals a crisis of identity. You may be so skilled at adapting to different people, environments, and expectations that you've lost touch with who you actually are. The shadow Shapeshifter becomes whoever they need to be to feel safe, loved, or accepted — a chameleon whose survival strategy has become their prison. You may present one face to family, another to friends, another to colleagues, with none feeling fully authentic. This card asks: beneath all the masks and adaptations, who are you? The golden thread of self runs through every form you take — but if you've been shifting for too long, you may need to sit still and rediscover it. Adaptability is a gift; self-erasure is a wound.",
    advice: "Are you adapting authentically or losing yourself?"
  },
  {
    id: "archetype-29",
    name: "Priestess",
    number: 29,
    category: "archetype",
    keywords: ["sacred feminine", "mystery", "receptivity", "intuition", "inner sanctum"],
    upright: "Honour the sacred feminine within you. True priestess energy makes the sacred accessible.",
    reversed: "Hoarding sacred knowledge as power; suppressing intuitive gifts out of fear or using them to manipulate.",
    description: "When the Priestess appears in a shadow reading, it reveals that you may be hoarding sacred knowledge, using spiritual wisdom as a source of power over others rather than sharing it freely. The shadow Priestess creates hierarchies of worthiness — deciding who is ready for truth and who is not. You may also be suppressing your intuitive gifts out of fear, or conversely, using them to manipulate. This card points to the wound of the sacred feminine — centuries of silencing that may make you either hide your mystical nature or weaponise it. The Priestess in shadow asks you to examine your relationship with mystery: are you a servant of truth or a gatekeeper? True priestess energy makes the sacred accessible, not exclusive.",
    advice: "How do you connect with your receptive, intuitive nature?"
  },
  {
    id: "archetype-30",
    name: "Knight",
    number: 30,
    category: "archetype",
    keywords: ["service", "devotion", "honour", "loyalty", "discernment"],
    upright: "Serve a cause greater than yourself with discernment. True devotion is fierce and questioning.",
    reversed: "Blind loyalty serving a cause or person that no longer deserves unquestioning allegiance.",
    description: "When the Knight appears in a shadow reading, it exposes blind loyalty — devotion that has become unquestioning, serving a cause, person, or institution that may no longer deserve your allegiance. The shadow Knight follows orders without examining their morality, defends positions without evaluating their truth, and sacrifices personal wellbeing for a mission that may not be just. You may be staying in a job, relationship, or belief system out of misguided loyalty long after it has become harmful. This card asks: who or what are you serving, and why? True knightly devotion is not blind — it is fierce and discerning. Examine whether your service arises from genuine conviction or from a fear of what happens when you stop following and start leading.",
    advice: "What are you devoted to? Does it deserve your loyalty?"
  },
  {
    id: "archetype-31",
    name: "Muse",
    number: 31,
    category: "archetype",
    keywords: ["inspiration", "awakening creativity in others", "catalyst", "spark", "creative fire"],
    upright: "Inspire without losing your own creative fire. Your light is meant to burn brightly on its own.",
    reversed: "Pouring creative energy into inspiring others while neglecting your own gifts and expression.",
    description: "When the Muse appears in a shadow reading, it reveals that you have been pouring your creative energy into inspiring others while neglecting your own creative expression. The shadow Muse lives vicariously through those they inspire — supporting partners' dreams, cheerleading friends' projects, nurturing others' talents — while their own gifts wither from neglect. You may have convinced yourself that your role is to be the wind beneath others' wings, but this card asks: what about your own flight? The Muse in shadow may also indicate an addiction to being needed for inspiration, deriving identity from being someone's catalyst rather than claiming your own creative authority. Your light is not meant only to illuminate others — it is meant to burn brightly on its own.",
    advice: "Are you inspiring others at the expense of your own dreams?"
  },
  {
    id: "archetype-32",
    name: "Philosopher",
    number: 32,
    category: "archetype",
    keywords: ["deep questioning", "meaning-making", "existential inquiry", "wisdom", "contemplation"],
    upright: "Question everything, but don't lose your footing. You can sit at the edge and still choose engagement.",
    reversed: "Questioning leading to nihilism or paralysis; using intellectual inquiry as defence against living.",
    description: "When the Philosopher appears in a shadow reading, it reveals that your questioning has led you to a dangerous edge — the brink of nihilism, where nothing seems to matter, or the paralysis of overthinking, where every decision becomes an existential crisis. The shadow Philosopher uses intellectual inquiry as a defence against living, turning every experience into an abstraction rather than feeling it directly. You may be so lost in questions about the meaning of life that you've forgotten to actually live it. This card warns against the trap of endless analysis: at some point, you must choose to act despite uncertainty, to love despite impermanence, to create despite meaninglessness. The abyss is real, but you don't have to fall in. You can sit at the edge and still choose engagement.",
    advice: "What big question is occupying your mind? Can you sit with not knowing?"
  },
  {
    id: "archetype-33",
    name: "Wanderer",
    number: 33,
    category: "archetype",
    keywords: ["purposeful drift", "discovery", "surrender", "trust", "directionlessness"],
    upright: "Trust the journey even without a map. The Wanderer's path has its own intelligence.",
    reversed: "Lack of direction used as avoidance; romanticising rootlessness while longing for belonging.",
    description: "When the Wanderer appears in a shadow reading, it questions whether your lack of direction is sacred surrender or avoidant drifting. The shadow Wanderer uses the philosophy of going with the flow to avoid making commitments, setting goals, or taking responsibility for the direction of their life. You may romanticise your rootlessness while secretly longing for belonging, purpose, or stability. This card distinguishes between the person who has released the need for control and the person who is simply afraid of choosing. One is liberation; the other is paralysis disguised as freedom. Ask yourself honestly: are you wandering toward something, or away from everything? The Wanderer's path has its own intelligence, but only if you are walking it with awareness rather than numbness.",
    advice: "Can you surrender to not knowing where you're going?"
  },
  {
    id: "archetype-34",
    name: "Sovereign",
    number: 34,
    category: "archetype",
    keywords: ["inner authority", "self-governance", "dignity", "responsibility", "self-mastery"],
    upright: "Rule yourself before seeking to influence others. True sovereignty is earned through inner security.",
    reversed: "Entitlement and belief that the world owes you; expecting others to organise around your needs.",
    description: "When the Sovereign appears in a shadow reading, it exposes entitlement — the belief that the world owes you something, that your needs should be prioritised, or that your authority is inherent rather than earned. The shadow Sovereign demands respect without offering it, expects others to accommodate their vision, and confuses personal desire with divine right. You may be acting as though the rules don't apply to you, or expecting others to organise their lives around your needs. This card asks you to examine where privilege has blinded you to others' experiences and where self-importance has replaced genuine self-worth. True sovereignty is not about reigning over others — it is about governing your own impulses, reactions, and choices with wisdom and humility.",
    advice: "Where do you need to exercise more self-governance?"
  },
  {
    id: "archetype-35",
    name: "Craftsman",
    number: 35,
    category: "archetype",
    keywords: ["mastery", "dedication", "excellence through practice", "craft", "patience"],
    upright: "Pursue mastery with patience and presence. Your worth exists independent of what your hands produce.",
    reversed: "Dedication to mastery becoming compulsive; work replacing living, worth defined entirely by productivity.",
    description: "When the Craftsman appears in a shadow reading, it reveals that your dedication to mastery has become compulsive — work has replaced living, and perfecting your craft has become an escape from the parts of life that cannot be controlled through skill. The shadow Craftsman defines their entire worth through their work, unable to rest, play, or simply be without producing something. You may be neglecting relationships, health, or joy in pursuit of excellence, telling yourself that the work matters more. This card asks: has your craft become a calling or a hiding place? There is a difference between the artisan who loves their work and the workaholic who fears what emerges in the silence. Put down your tools occasionally. Your worth exists independent of what your hands produce.",
    advice: "What skill are you developing? Are you enjoying the process?"
  },
  {
    id: "archetype-36",
    name: "Liberator",
    number: 36,
    category: "archetype",
    keywords: ["freedom", "emancipation", "breaking chains", "justice", "empowerment"],
    upright: "Free yourself and others from oppression. You cannot lead others out of chains you still wear.",
    reversed: "Saviour complex; rescuing others who need to navigate their own freedom; fighting others' battles.",
    description: "When the Liberator appears in a shadow reading, it exposes a saviour complex — the compulsive need to rescue others from situations they may need to navigate themselves. The shadow Liberator swoops in to save, deriving identity and purpose from being the one who breaks chains, sometimes without being asked. You may be projecting your own need for liberation onto others, fighting battles that aren't yours, or using activism as a way to avoid confronting your own imprisonment. This card asks: are you liberating others because they need freedom, or because you need to feel powerful? True liberation empowers others to free themselves rather than creating dependence on you as the liberator. Most importantly — have you freed yourself? You cannot lead others out of chains you still wear.",
    advice: "Where do you see oppression that needs challenging?"
  },
  {
    id: "archetype-37",
    name: "Companion",
    number: 37,
    category: "archetype",
    keywords: ["loyalty", "presence", "friendship", "walking beside", "mutual support"],
    upright: "Walk beside others without losing your own path. True companionship requires two individuals.",
    reversed: "Loyalty crossed into codependency; so intertwined with another you cannot distinguish your own path.",
    description: "When the Companion appears in a shadow reading, it reveals that your loyalty has crossed into codependency — you have become so intertwined with another person that you can no longer distinguish their path from your own. The shadow Companion fears abandonment so deeply that they sacrifice their own direction, dreams, and truth to maintain the relationship. You may be suppressing disagreements, mirroring another's opinions, or arranging your entire life around someone else's needs and schedule. This card asks: can you be loyal without being absorbed? Can you walk beside someone without abandoning your own journey? True companionship requires two individuals with their own lanterns, their own paths, choosing to walk together.",
    advice: "Are your closest relationships balanced and mutual?"
  },
  {
    id: "archetype-38",
    name: "Destroyer",
    number: 38,
    category: "archetype",
    keywords: ["sacred destruction", "clearing", "renewal", "intentional endings", "making space"],
    upright: "Destroy what no longer serves so new life can emerge. Sacred destruction is intentional, not impulsive.",
    reversed: "Destructive impulses losing sacred purpose; burning bridges without building new ones.",
    description: "When the Destroyer appears in a shadow reading, it warns that your destructive impulses have lost their sacred purpose. The shadow Destroyer tears down without vision, burns bridges without building new ones, and confuses devastation with liberation. You may be ending relationships, quitting jobs, or abandoning projects in cycles of impulsive destruction, telling yourself each time that you're clearing space for something better. But nothing new is growing in the rubble because you keep destroying before anything has time to take root. This card distinguishes between sacred destruction — the intentional clearing of what is dead — and nihilistic destruction — the compulsive burning of everything because building feels too vulnerable. Ask yourself: are you destroying with intention, or with rage?",
    advice: "What in your life needs to end for something new to begin?"
  },
  {
    id: "archetype-39",
    name: "Innocent",
    number: 39,
    category: "archetype",
    keywords: ["purity", "trust", "faith", "optimism", "open-heartedness"],
    upright: "Approach life with trust while maintaining discernment. Cultivate a mature innocence — eyes and heart open.",
    reversed: "Dangerous naivety; refusing to see red flags or darker aspects of reality that have already arrived.",
    description: "When the Innocent appears in a shadow reading, it reveals dangerous naivety — a refusal to see the darker aspects of reality because acknowledging them would shatter your worldview. The shadow Innocent denies red flags in relationships, ignores warning signs in situations, and clings to an idealised version of people and life that doesn't match reality. You may be so invested in seeing the good that you've become blind to genuine threats. This card also reveals the wounded Innocent — someone whose trust was broken so profoundly that they either cling to innocence as a survival mechanism or have lost it entirely, becoming cynical and closed. The invitation is to cultivate a mature innocence: eyes open, heart open — seeing beauty and possibility while also acknowledging shadow.",
    advice: "Where can you bring more trust and openness to your life?"
  },
  {
    id: "archetype-40",
    name: "Mentor",
    number: 40,
    category: "archetype",
    keywords: ["guidance from experience", "wisdom passed down", "teaching", "fostering growth"],
    upright: "Guide others while continuing your own journey. The torch is meant to be passed, not held forever.",
    reversed: "Living vicariously through those you guide; possessive of students, threatened when they surpass you.",
    description: "When the Mentor appears in a shadow reading, it reveals that you may be living vicariously through those you guide, projecting your unfulfilled ambitions onto protégés rather than pursuing them yourself. The shadow Mentor can also become possessive of their students, threatened when they surpass or diverge from the mentor's path. You may be using the mentoring relationship to maintain relevance, authority, or control. This card asks: are you guiding others toward their destiny or toward yours? True mentorship celebrates the student's departure and evolution, even when they choose a different direction. It also asks whether you are still learning and growing yourself, or whether you've retired into the comfortable role of the one who already knows. The torch is meant to be passed, not held forever.",
    advice: "What have you learned that could help someone else?"
  },
  {
    id: "archetype-41",
    name: "Diplomat",
    number: 41,
    category: "archetype",
    keywords: ["negotiation", "tact", "bridge-building", "mediation", "balance"],
    upright: "Build bridges without abandoning your own shore. True diplomacy stands firmly on its own ground.",
    reversed: "People-pleasing disguised as diplomacy; adapting views to audience, losing authentic position entirely.",
    description: "When the Diplomat appears in a shadow reading, it exposes people-pleasing disguised as diplomacy. The shadow Diplomat is so skilled at reading rooms and managing perceptions that they've lost touch with their own authentic position. You may be agreeing with everyone, adapting your views to your audience, and presenting yourself as neutral when you actually hold strong opinions. This chronic shape-shifting erodes your integrity and leaves you feeling invisible despite being at the centre of every negotiation. This card asks you to examine the cost of your likability. What do you actually believe when no one is watching? True diplomacy bridges divides while standing firmly on your own ground. If you have no ground of your own, you are not a bridge — you are just the gap between others.",
    advice: "Where are you compromising too much to keep peace?"
  },
  {
    id: "archetype-42",
    name: "Dreamer",
    number: 42,
    category: "archetype",
    keywords: ["vision", "imagination", "possibility", "hope", "potential"],
    upright: "Dream boldly, then wake up and build. Select one dream and take a concrete step today.",
    reversed: "Lost in possibility; preferring perfection of imagination to the messiness of execution.",
    description: "When the Dreamer appears in a shadow reading, it reveals that you have become lost in the realm of possibility, unable or unwilling to choose a single dream and commit to making it real. The shadow Dreamer prefers the perfection of imagination to the messiness of execution, keeping dozens of potential lives alive in their mind rather than living any one of them. You may be a perpetual planner, an endless brainstormer, someone who journals about goals but never takes the first step. This card warns that dreams without action are just pleasant distractions from reality. Every possibility you refuse to choose is a life you refuse to live. Select one dream — the one that quickens your pulse — and take a concrete step toward it today. Let the other bubbles float. This one is ready to solidify.",
    advice: "Which of your dreams deserves action today?"
  },
  {
    id: "archetype-43",
    name: "Phoenix",
    number: 43,
    category: "archetype",
    keywords: ["rebirth", "renewal", "rising from ashes", "resilience", "transformation"],
    upright: "Let what must die die, so you can rise renewed. Sometimes the bravest act is to keep flying.",
    reversed: "Addicted to crisis and the cycle of collapse-rebirth; unconsciously creating catastrophes to feel alive.",
    description: "When the Phoenix appears in a shadow reading, it reveals an unhealthy relationship with destruction and renewal — you may have become addicted to the cycle of crisis, collapse, and rebirth. The shadow Phoenix unconsciously creates catastrophes so they can experience the exhilarating rise from ashes. You may burn down relationships, careers, or entire life chapters not because they needed to end, but because you only feel alive during the drama of transformation. This card asks: do you need another death-and-rebirth cycle, or are you avoiding the quieter, less dramatic work of sustained growth? Not every renewal requires destruction. Sometimes the bravest thing the Phoenix can do is not burst into flames — it is to simply keep flying, maintaining the warmth without the inferno.",
    advice: "What part of your old self needs to burn away?"
  },
  {
    id: "archetype-44",
    name: "Weaver",
    number: 44,
    category: "archetype",
    keywords: ["connection", "pattern-making", "wholeness", "interdependence", "seeing threads"],
    upright: "See the threads that connect all things. Some threads are meant to hang free.",
    reversed: "Obsessive need to find meaning in everything; enmeshment making separation from others impossible.",
    description: "When the Weaver appears in a shadow reading, it reveals either an obsessive need to find meaning in everything — seeing patterns where none exist — or a tendency toward enmeshment, where you weave yourself so tightly into others' lives that separation becomes impossible. The shadow Weaver cannot tolerate loose threads: every coincidence must be significant, every event must be part of a grand plan, every relationship must be fated. This need for interconnection can become its own trap, making it impossible to let go of people, situations, or beliefs that no longer serve you because you've woven them into your identity narrative. This card asks you to loosen your grip on the loom. Not everything is connected. Some threads are meant to hang free.",
    advice: "What patterns are emerging in your life right now?"
  }
];

export const transformationCards: TarotCard[] = [
  {
    id: "transformation-1",
    name: "Awareness",
    number: 1,
    category: "transformation",
    keywords: ["seeing hidden truths", "blind spots", "witnessing", "clarity", "observation"],
    upright: "Observe yourself and situations without judgment. Awareness is the first step of all transformation.",
    reversed: "Blind spots causing harm; continued unawareness of patterns, effects on others, or missing information.",
    description: "When Awareness appears in a shadow reading, it illuminates your blind spots — the aspects of yourself and your situation that you have been unable or unwilling to see. This is not a failure; blind spots are inherent to the human condition. But this card signals that continued unawareness is now causing harm. You may be repeating patterns you don't recognise, affecting others in ways you don't understand, or missing crucial information because your perspective is too narrow. The invitation of this card is to cultivate the witness within — the part of you that can observe your thoughts, emotions, and behaviours without judgment. Awareness is the first and most essential step of all transformation.",
    advice: "What are you not noticing about yourself?"
  },
  {
    id: "transformation-2",
    name: "Acceptance",
    number: 2,
    category: "transformation",
    keywords: ["allowing reality", "letting go", "flow", "peace", "release of resistance"],
    upright: "Let go of resistance and flow with life. Only from acceptance can genuine change begin.",
    reversed: "Fighting against what is; arguing with reality; clinging to how things should be rather than what is.",
    description: "When Acceptance appears in a shadow reading, it reveals that you are in a state of resistance — fighting against what is, arguing with reality, or refusing to acknowledge a truth that has already arrived. This resistance is exhausting you. You may be clinging to how things should be, grieving a version of life that never existed, or refusing to let go of a person, situation, or identity that has already changed. Acceptance does not mean approval or passivity — it means acknowledging reality as your starting point rather than your enemy. Only from a place of acceptance can genuine change begin. What remains when you stop fighting is peace — and from peace, wise action becomes possible.",
    advice: "Where can you practice acceptance today?"
  },
  {
    id: "transformation-3",
    name: "Responsibility",
    number: 3,
    category: "transformation",
    keywords: ["owning your choices", "accountability", "response-ability", "agency", "integrity"],
    upright: "Take control and embrace accountability. You cannot change what you refuse to own.",
    reversed: "Blame-shifting and externalising; avoiding accountability for harm caused or consequences set in motion.",
    description: "When Responsibility appears in a shadow reading, it asks you to stop externalising and start owning. You may be caught in cycles of blame — pointing at partners, parents, employers, or circumstances as the cause of your unhappiness. While external factors certainly shape our lives, this card reminds you that your response to those factors is entirely your own. The word itself holds the key: response-ability — your ability to choose how you respond. This card may also reveal where you are avoiding accountability for harm you've caused, decisions you've made, or consequences you've set in motion. You cannot change what you refuse to own.",
    advice: "What responsibility are you avoiding?"
  },
  {
    id: "transformation-4",
    name: "Forgiveness",
    number: 4,
    category: "transformation",
    keywords: ["releasing past hurts", "freedom from resentment", "self-forgiveness", "unburdening", "healing"],
    upright: "Free yourself and others from blame. Forgiveness is releasing the chains that tether you to the past.",
    reversed: "Carrying resentment and bitterness that poisons the present; unforgiveness directed at self or others.",
    description: "When Forgiveness appears in a shadow reading, it reveals that you are carrying resentment, bitterness, or old wounds that are poisoning your present. Unforgiveness is like drinking poison and waiting for the other person to suffer — it binds you to the very pain you wish to escape. You may be holding grudges against others, but often the deepest and most necessary forgiveness is the forgiveness you owe yourself. For mistakes made, opportunities missed, people hurt, or time lost. This card does not ask you to condone harm or reconcile with those who damaged you. Forgiveness is not about them — it is about releasing the chains that keep you tethered to the past. You deserve to walk forward unburdened.",
    advice: "Who or what do you need to forgive?"
  },
  {
    id: "transformation-5",
    name: "Courage",
    number: 5,
    category: "transformation",
    keywords: ["facing fear", "taking action", "threshold", "bravery", "stepping forward"],
    upright: "Step forward despite uncertainty. You have survived everything that has ever happened to you.",
    reversed: "Fear-driven avoidance; knowing what needs to be done but remaining frozen at the threshold.",
    description: "When Courage appears in a shadow reading, it is a direct call to action — you know what you need to do, and you are not doing it. Fear has become your decision-maker, and avoidance has become your default. This card appears when you are at a threshold: brilliant light waits on the other side, but stepping through requires leaving the familiar shadows behind. Courage does not ask you to be fearless — it asks you to act despite the fear. You have survived every difficult thing that has ever happened to you. Trust that same resilience now. Take the step. The other side is worth it.",
    advice: "Where can you act despite fear?"
  },
  {
    id: "transformation-6",
    name: "Boundaries",
    number: 6,
    category: "transformation",
    keywords: ["protecting energy", "saying no", "self-respect", "healthy limits", "clarity"],
    upright: "Say no when needed; preserve self-respect. Saying no to what drains you is saying yes to your life.",
    reversed: "Energy field compromised; saying yes when meaning no, absorbing others' emotions as your own.",
    description: "When Boundaries appears in a shadow reading, it reveals that your energy field has been compromised — you are letting too much in, giving too much out, or both. You may be saying yes when you mean no, absorbing others' emotions as if they were your own, or allowing people to cross lines that leave you feeling violated, exhausted, or resentful. The shadow of poor boundaries often stems from a belief that setting limits means being selfish, unloving, or unkind. But boundaries are not walls — they define where you end and another begins. Without them, you cannot truly love or be loved. This card is permission to protect your peace. Saying no to what drains you is saying yes to your own life.",
    advice: "Where do you need to set limits?"
  },
  {
    id: "transformation-7",
    name: "Compassion",
    number: 7,
    category: "transformation",
    keywords: ["kindness to self and others", "softening", "empathy", "warmth", "tenderness"],
    upright: "Respond to struggles with love. Speak to yourself as you would speak to someone you love dearly.",
    reversed: "Heart hardened toward self or others; judgment, emotional numbness, or indifference as survival strategy.",
    description: "When Compassion appears in a shadow reading, it reveals that you have hardened your heart — either toward yourself or toward others. You may be operating from judgment, cynicism, or emotional numbness, having experienced so much pain that softness feels dangerous. The shadow of compassion is not cruelty — it is indifference. You may have stopped caring as a survival mechanism, detaching from suffering because feeling it fully seemed unbearable. This card gently asks you to let your heart soften, even just a little. Self-compassion is especially vital: speak to yourself as you would speak to someone you love dearly.",
    advice: "How can you show compassion today?"
  },
  {
    id: "transformation-8",
    name: "Trust",
    number: 8,
    category: "transformation",
    keywords: ["faith in life", "surrender", "belief in timing", "allowing", "openness"],
    upright: "Believe in your path and timing. The bridge appears one step at a time — trust the next step.",
    reversed: "Crisis of faith; paralysis from doubt; needing certainty before committing to any direction.",
    description: "When Trust appears in a shadow reading, it reveals a crisis of faith — in yourself, in others, in the process of life itself. You may be paralysed by doubt, unable to commit to a direction because you cannot guarantee the outcome. The shadow of trust is the need for certainty in a fundamentally uncertain world. You may have been betrayed, disappointed, or let down so many times that vulnerability feels foolish. But living without trust is living without movement — you stand frozen at the edge, refusing to take the step because you cannot see the entire bridge. This card reminds you that the bridge appears one step at a time. You only need enough trust for the next step.",
    advice: "What do you need to trust more?"
  },
  {
    id: "transformation-9",
    name: "Integration",
    number: 9,
    category: "transformation",
    keywords: ["wholeness", "shadow becoming ally", "accepting all parts", "reunion with self", "completion"],
    upright: "Accept all parts of yourself to unlock growth. Integration makes you not darker but more complete.",
    reversed: "Continuing to exile rejected parts of self; fragmentation expressing through triggers and self-sabotage.",
    description: "When Integration appears in a shadow reading, it signals that you are ready for one of the most profound transformations available: the reunion with your rejected self. You have been exiling parts of who you are — labelling them as bad, shameful, or unacceptable — and this fragmentation is costing you your wholeness. Every quality you've disowned still lives within you, expressing itself in distorted ways through projection, triggers, and self-sabotage. Integration does not mean indulging your shadow — it means acknowledging it, understanding its origins, and finding its gifts. The angry part of you holds passion. The fearful part holds wisdom. When you merge with your shadow rather than fighting it, you become not darker but more complete.",
    advice: "How can you integrate a hidden part of yourself?"
  },
  {
    id: "transformation-10",
    name: "Authenticity",
    number: 10,
    category: "transformation",
    keywords: ["living your truth", "dropping the mask", "genuine expression", "being real", "alignment"],
    upright: "Express yourself without fear. The people meant for the real you can only find you when you stop hiding.",
    reversed: "Living behind masks; performing an acceptable version of self rather than the real one.",
    description: "When Authenticity appears in a shadow reading, it reveals that you are living behind masks — performing a version of yourself that you believe is more acceptable, lovable, or safe than who you truly are. You may be saying what others want to hear, pursuing goals that aren't yours, or suppressing parts of your personality to fit in. The exhaustion of inauthenticity is bone-deep: it takes enormous energy to maintain a persona that isn't aligned with your soul. This card signals that the masks are ready to come off. The people who love your masks don't love you — they love the performance. The relationships and experiences meant for the real you can only find you when you stop hiding.",
    advice: "Where are you not being authentic?"
  },
  {
    id: "transformation-11",
    name: "Liberation",
    number: 11,
    category: "transformation",
    keywords: ["freedom from patterns", "breaking cycles", "expansion", "release", "emancipation"],
    upright: "Break limiting cycles and expand. The cage was built from your own beliefs — you hold the key.",
    reversed: "Trapped in cycles not yet recognised as cages; repeating same patterns wondering why nothing changes.",
    description: "When Liberation appears in a shadow reading, it signals that you are trapped in cycles you may not even recognise as cages. These patterns — of thought, behaviour, relationship, or self-image — may have once served a protective purpose, but they have become your prison. You may be repeating the same relationship dynamic, the same career frustrations, or the same self-defeating habits, wondering why nothing changes. Liberation requires you to first see the cage: name the pattern, trace its origin, understand what it protected you from. Then make the terrifying choice to step outside it. The cage was built from your own beliefs — which means you also hold the key.",
    advice: "Which patterns are holding you back?"
  },
  {
    id: "transformation-12",
    name: "Awakening",
    number: 12,
    category: "transformation",
    keywords: ["higher consciousness", "fundamental shift", "enlightenment", "seeing clearly", "unfolding"],
    upright: "See life from a broader, enlightened perspective. Awakening is something you allow, not achieve.",
    reversed: "Ego resisting transformation; spiritual ego using awakening as status rather than lived humility.",
    description: "When Awakening appears in a shadow reading, it is the most powerful signal in the deck: you are on the cusp of a fundamental shift in consciousness, but your ego is resisting the transformation. The shadow of awakening is spiritual ego — believing you are more evolved than others, using spiritual concepts to judge or bypass, or confusing intellectual understanding with lived embodiment. True awakening is not a destination or a status — it is a continuous unfolding that requires humility, surrender, and the willingness to have everything you thought you knew dismantled. Let go of who you think you are. The cosmic mandala unfolding around you is not something you achieve — it is something you allow.",
    advice: "How can you gain a higher perspective today?"
  }
];

export const allCards: TarotCard[] = [
  ...shadowCards,
  ...archetypeCards,
  ...transformationCards
];

export const categoryInfo: Record<CardCategory, { label: string; color: string; count: number; description: string }> = {
  shadow: {
    label: "Shadow Cards",
    color: "#8B6BE8",
    count: shadowCards.length,
    description: "The hidden, unconscious aspects of the psyche that we tend to repress or deny."
  },
  archetype: {
    label: "Archetype Cards",
    color: "#4ECDC4",
    count: archetypeCards.length,
    description: "Universal patterns of the collective unconscious that manifest as potentials in every person."
  },
  transformation: {
    label: "Transformation Cards",
    color: "#F7B731",
    count: transformationCards.length,
    description: "Cards representing the stages and thresholds of deep personal and spiritual transformation."
  }
};
