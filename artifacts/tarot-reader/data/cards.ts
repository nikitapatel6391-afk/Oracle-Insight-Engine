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
    name: "Shadow Child",
    number: 1,
    category: "shadow",
    keywords: ["vulnerability", "innocence", "past trauma", "abandonment"],
    upright: "Unhealed wounds from childhood surface. The client carries pain from early experiences that still shape their present behaviour and relationships. The child within is asking to be seen.",
    reversed: "Healing the inner child, reclaiming innocence, moving past old wounds with compassion and understanding.",
    description: "The Shadow Child represents the part of us that was hurt before we could protect ourselves. This shadow holds our deepest wounds and also our greatest capacity for healing and tenderness.",
    advice: "Acknowledge the child within. What would you tell your younger self right now? Compassion for the past self opens the door to present healing."
  },
  {
    id: "shadow-2",
    name: "The Saboteur",
    number: 2,
    category: "shadow",
    keywords: ["self-destruction", "fear of success", "blocks", "undermining"],
    upright: "Unconscious patterns of self-sabotage are at play. The client may be blocking their own path forward out of fear of success or unworthiness.",
    reversed: "Recognizing and redirecting self-defeating patterns. The saboteur's energy is being transformed into healthy protection.",
    description: "The Saboteur ensures we never get too close to what we truly want. It operates from fear of failure — and often, fear of success.",
    advice: "Notice where you keep tripping yourself up. What story are you telling yourself about why you can't have what you want? Challenge that narrative."
  },
  {
    id: "shadow-3",
    name: "The Victim",
    number: 3,
    category: "shadow",
    keywords: ["powerlessness", "blame", "martyrdom", "helplessness"],
    upright: "Feelings of powerlessness and victimhood dominate. The client may be surrendering their agency and blaming external forces for their circumstances.",
    reversed: "Reclaiming personal power. Moving from victim consciousness to survivor and eventually creator of their reality.",
    description: "The Victim shadow keeps us small by convincing us we have no power over our lives. It often develops as a genuine response to real powerlessness.",
    advice: "Where do you feel truly powerless? Is it real or perceived? Identify one small action you could take to reclaim your agency right now."
  },
  {
    id: "shadow-4",
    name: "The Suppressor",
    number: 4,
    category: "shadow",
    keywords: ["suppression", "burying feelings", "denial", "keeping the lid on"],
    upright: "Emotions, truths, or experiences are being suppressed — pushed down before they can be felt or expressed. What is being kept beneath the surface is building pressure.",
    reversed: "What has been suppressed is beginning to surface. The held breath is releasing. Feelings long denied are finding their way into the light.",
    description: "The Suppressor keeps peace at the cost of truth. It has learned that certain feelings, needs, or truths are too dangerous or too much for others to handle — and so they are buried. The cost is always paid eventually.",
    advice: "What have you been suppressing that needs to be expressed? What feelings have you told yourself are not allowed? Name what is held down. It is asking to be heard."
  },
  {
    id: "shadow-5",
    name: "The Destroyer",
    number: 5,
    category: "shadow",
    keywords: ["rage", "annihilation", "endings", "wrath"],
    upright: "Destructive impulses are present — toward self, others, or life structures. Intense anger or desire to tear everything down is active.",
    reversed: "Channeling destructive energy into purposeful endings. Clearing what truly needs to go to make space for new growth.",
    description: "The Destroyer holds our capacity for rage and annihilation. What wants to be burned down? Sometimes destruction is the only honest path forward.",
    advice: "What in your life has outlived its usefulness? What are you holding onto that needs to end? Sometimes the most loving act is letting something die."
  },
  {
    id: "shadow-6",
    name: "The Manipulator",
    number: 6,
    category: "shadow",
    keywords: ["control", "deception", "hidden agendas", "power over others"],
    upright: "Manipulative patterns are active — either the client is manipulating others or being manipulated. Hidden agendas and indirect communication.",
    reversed: "Choosing direct, honest communication. Releasing the need to control outcomes or others through indirect means.",
    description: "The Manipulator emerges when we feel we cannot get our needs met directly. It operates through indirect control, deception, and hidden agendas.",
    advice: "What do you really want here? Practice asking for it directly. What's stopping you from stating your truth plainly?"
  },
  {
    id: "shadow-7",
    name: "The Coward",
    number: 7,
    category: "shadow",
    keywords: ["avoidance", "retreat", "fear", "backing down"],
    upright: "Fear is causing retreat from necessary confrontation, change, or truth. The client is avoiding something important.",
    reversed: "Finding courage in small steps. Moving toward feared situations with awareness and self-compassion.",
    description: "The Coward isn't weak — it's a protective mechanism that once kept us safe. Now it keeps us small. Courage isn't the absence of fear.",
    advice: "What are you avoiding right now? Name it clearly. What would one small brave step look like? You don't have to leap — just step."
  },
  {
    id: "shadow-8",
    name: "The Liar",
    number: 8,
    category: "shadow",
    keywords: ["deception", "self-deception", "illusion", "hidden truth"],
    upright: "Lies — to self or others — are distorting the client's perception of reality. Something important is being hidden or denied.",
    reversed: "Commitment to radical honesty. The truth is coming to light even if uncomfortable. Self-deception is dissolving.",
    description: "The Liar protects us from painful truths. But the deepest lies we tell are to ourselves. What truth are you not ready to face?",
    advice: "What's the truth you've been avoiding? Sometimes we lie because the truth feels unbearable. Start with the lie and work toward what it's protecting."
  },
  {
    id: "shadow-9",
    name: "The Miser",
    number: 9,
    category: "shadow",
    keywords: ["hoarding", "scarcity", "withholding", "fear of lack"],
    upright: "Scarcity consciousness drives withholding — of love, resources, time, or generosity. Fear of not having enough dominates.",
    reversed: "Opening to abundance and generosity. Releasing the grip of scarcity thinking and trusting in enough.",
    description: "The Miser hoards not just money but love, attention, time, and energy. Scarcity thinking whispers: there is never enough, therefore I must grip tightly.",
    advice: "Where are you withholding right now? What do you fear will run out? Practice one small act of deliberate generosity this week."
  },
  {
    id: "shadow-10",
    name: "The Addict",
    number: 10,
    category: "shadow",
    keywords: ["compulsion", "escape", "numbing", "dependency"],
    upright: "Addictive patterns are present — substance, behavior, relationship, or thought patterns used to escape or numb. What are you running from?",
    reversed: "Facing what the addiction is masking. Beginning the journey toward the underlying wound rather than its symptom.",
    description: "The Addict seeks relief from pain through compulsive patterns. All addictions are attempts at self-medication. The question is always: what are you trying not to feel?",
    advice: "What are you numbing? What feeling are you trying not to have? The addiction is a doorway to the real issue. Walk toward the discomfort, not away."
  },
  {
    id: "shadow-11",
    name: "The Narcissist",
    number: 11,
    category: "shadow",
    keywords: ["grandiosity", "lack of empathy", "false self", "entitlement"],
    upright: "Narcissistic patterns are present — extreme self-focus, inability to feel empathy, or grandiosity masking profound shame.",
    reversed: "Cracking open the false self. Vulnerability and genuine connection becoming possible. Shame is being met with compassion.",
    description: "The Narcissist is built on a foundation of shame, covered by an impenetrable wall of superiority. Beneath the grandiosity is a terrified self.",
    advice: "Where is entitlement showing up? Can you find the wound underneath the superiority? What would it feel like to need someone?"
  },
  {
    id: "shadow-12",
    name: "The Tyrant",
    number: 12,
    category: "shadow",
    keywords: ["domination", "control", "abuse of power", "fear-based leadership"],
    upright: "Power is being abused — through dominance, control, or intimidation. A leadership style based in fear rather than love.",
    reversed: "Transforming power into service and leadership with integrity. Moving from domination to empowerment of others.",
    description: "The Tyrant uses power over others as a defense against their own powerlessness. Control becomes the substitute for genuine connection and trust.",
    advice: "Where are you trying to control what cannot be controlled? What would it look like to lead by inspiring rather than demanding?"
  },
  {
    id: "shadow-13",
    name: "The Judge",
    number: 13,
    category: "shadow",
    keywords: ["criticism", "condemnation", "harsh standards", "rejection"],
    upright: "Harsh judgment — of self or others — is present. Critical inner dialogue and perfectionism are causing suffering.",
    reversed: "Moving toward discernment rather than judgment. Compassion for self and others replacing harsh condemnation.",
    description: "The Judge condemns without mercy. What we judge most harshly in others often mirrors what we cannot accept in ourselves.",
    advice: "Notice your internal critic. What standards are you holding yourself or others to? Where did those standards come from? Are they yours?"
  },
  {
    id: "shadow-14",
    name: "The Perfectionist",
    number: 14,
    category: "shadow",
    keywords: ["impossible standards", "procrastination", "fear of failure", "never enough"],
    upright: "Perfectionism is blocking progress, joy, and completion. The fear that nothing is ever good enough creates paralysis.",
    reversed: "Embracing 'good enough' and releasing the grip of impossible standards. Progress and completion over perfection.",
    description: "The Perfectionist is fear dressed up as standards. Nothing is ever quite right, quite finished, quite good enough — including the self.",
    advice: "What would you do if it didn't have to be perfect? What are you not starting or finishing because it might not be perfect?"
  },
  {
    id: "shadow-15",
    name: "The Escapist",
    number: 15,
    category: "shadow",
    keywords: ["fantasy", "avoidance", "dissociation", "running away"],
    upright: "Reality is being avoided through fantasy, distraction, or dissociation. An important situation requires full presence.",
    reversed: "Choosing presence over escape. Returning to what is real and what needs attention. Grounding is available.",
    description: "The Escapist would rather live anywhere but here. Fantasy, distraction, and numbing become preferable to the discomfort of the present.",
    advice: "What is so uncomfortable about your current reality that you'd rather be somewhere else? What would change if you stayed present with it?"
  },
  {
    id: "shadow-16",
    name: "The Glutton",
    number: 16,
    category: "shadow",
    keywords: ["excess", "overindulgence", "insatiability", "more"],
    upright: "Insatiable hunger — for food, experience, love, validation, or sensation. Nothing feels like enough. Overindulgence as a pattern.",
    reversed: "Finding genuine satisfaction and nourishment. The hunger is being recognized and its true source addressed.",
    description: "The Glutton cannot be satisfied because what it truly hungers for cannot be consumed. It fills the spiritual emptiness with physical or emotional excess.",
    advice: "What are you truly hungry for that you're trying to fill with excess? Name the deeper need beneath the craving."
  },
  {
    id: "shadow-17",
    name: "The Sloth",
    number: 17,
    category: "shadow",
    keywords: ["stagnation", "inertia", "depression", "giving up"],
    upright: "Stagnation, inertia, or depression is creating paralysis. The energy needed for movement and growth is blocked or depleted.",
    reversed: "Finding the thread of motivation. Small movements beginning to break the inertia. Life-force returning.",
    description: "The Sloth is not laziness — it is often the shadow of deep depression or overwhelm. The body and spirit have simply stopped believing in movement.",
    advice: "What would one tiny step look like right now? Not a leap — a step. What's blocking your energy? Beneath the inertia, what is the deeper exhaustion?"
  },
  {
    id: "shadow-18",
    name: "Rebel Without Cause",
    number: 18,
    category: "shadow",
    keywords: ["defiance", "rejection of authority", "reactivity", "rebellion for its own sake"],
    upright: "Reflexive rebellion against authority, structure, or expectation — without discernment about whether this defiance truly serves the self. Reactivity masquerading as freedom.",
    reversed: "Moving from reaction to conscious choice. Discovering what you truly stand for, not just what you stand against.",
    description: "The Rebel Without Cause says no automatically — to authority, to rules, to anything that feels like control — without asking whether that 'no' serves their actual values or simply protects a wound.",
    advice: "Is this defiance conscious or reactive? What are you really saying no to, and what are you saying yes to by doing so? Rebellion that serves no clear purpose often serves an old wound."
  },
  {
    id: "shadow-19",
    name: "The Worrier",
    number: 19,
    category: "shadow",
    keywords: ["anxiety", "catastrophizing", "rumination", "worst-case thinking"],
    upright: "Anxiety and catastrophic thinking are dominating the client's mental landscape. The mind is living in imagined futures of disaster.",
    reversed: "Developing trust in the present moment. Anxiety patterns being recognized and gently redirected. Nervous system calming.",
    description: "The Worrier keeps vigilant watch against all possible dangers — most of which never arrive. Anxiety is the shadow of a future that hasn't happened.",
    advice: "How much of what you're worrying about is actually happening right now? What would you do if you stopped imagining disaster and just dealt with what is real?"
  },
  {
    id: "shadow-20",
    name: "The Controller",
    number: 20,
    category: "shadow",
    keywords: ["hypervigilance", "micromanagement", "distrust", "rigidity"],
    upright: "The need to control every outcome and person is dominating. Hypervigilance and rigidity are exhausting the client.",
    reversed: "Learning to trust and surrender control. Flexibility and faith in outcomes beginning to replace anxiety-driven management.",
    description: "The Controller grips tightly because life once felt terrifyingly out of control. Managing everything is the only way to feel safe.",
    advice: "What are you trying to prevent by controlling this? What would happen if you let go, just a little? Where is the trust deficit coming from?"
  },
  {
    id: "shadow-21",
    name: "The Grudge Holder",
    number: 21,
    category: "shadow",
    keywords: ["resentment", "unforgiveness", "bitterness", "old wounds"],
    upright: "Resentment and unforgiveness are creating a prison. Old wounds are being kept alive through repeated revisiting and storytelling.",
    reversed: "Beginning the journey toward forgiveness — not for others, but for your own liberation. The grip is loosening.",
    description: "The Grudge Holder keeps old wounds fresh through constant remembering. Resentment is the poison we drink hoping someone else suffers.",
    advice: "Who are you still punishing in your mind? What would it cost you to forgive — and what would it free? Forgiveness doesn't excuse what happened."
  },
  {
    id: "shadow-22",
    name: "The Pleaser",
    number: 22,
    category: "shadow",
    keywords: ["people-pleasing", "approval-seeking", "self-abandonment", "fawning"],
    upright: "The relentless need for approval is causing the client to betray their own needs, values, and authenticity.",
    reversed: "Learning that authentic self-expression is more sustainable than performance. Saying no and surviving the discomfort.",
    description: "The Pleaser has learned that their safety depends on keeping others happy. Saying yes to everyone is the same as saying no to yourself.",
    advice: "Whose approval are you seeking right now? What would you do or say if you weren't afraid of disappointing them?"
  },
  {
    id: "shadow-23",
    name: "The Orphan",
    number: 23,
    category: "shadow",
    keywords: ["abandonment", "belonging", "loneliness", "disconnection"],
    upright: "Deep feelings of not belonging, of being fundamentally separate and alone. The wound of abandonment is active.",
    reversed: "Finding genuine community and belonging. The orphan's journey toward home — discovering that home is within.",
    description: "The Orphan carries the primal wound of not belonging, of being cast out or left. It searches everywhere for the family it never had.",
    advice: "Where do you feel you don't belong? What would it feel like to belong to yourself first? Can you be your own home base?"
  },
  {
    id: "shadow-24",
    name: "The Parasite",
    number: 24,
    category: "shadow",
    keywords: ["dependency", "draining others", "emotional vampirism", "taking without giving"],
    upright: "Unhealthy patterns of emotional dependency or taking from others without reciprocation. Energy is being drained from relationships.",
    reversed: "Developing self-sufficiency and reciprocal exchange. Learning to give as well as receive.",
    description: "The Parasite cannot yet sustain itself and must attach to a host for survival — emotionally, financially, or energetically.",
    advice: "Are you currently in a one-sided relationship? Who is giving more than they're receiving? What would genuine reciprocity look like here?"
  },
  {
    id: "shadow-25",
    name: "The Bully",
    number: 25,
    category: "shadow",
    keywords: ["intimidation", "aggression", "dominance", "insecurity"],
    upright: "Intimidation and aggressive behavior are being used to compensate for deep insecurity. The bully is always a terrified person.",
    reversed: "Vulnerability beginning to crack open the aggressive exterior. The fear beneath the force is being acknowledged.",
    description: "The Bully is always protecting a terrified inner self. Aggression is the armor worn over profound inadequacy.",
    advice: "Where is the vulnerability that the aggression is protecting? What would happen if you were seen as uncertain or afraid?"
  },
  {
    id: "shadow-26",
    name: "The Bigot",
    number: 26,
    category: "shadow",
    keywords: ["prejudice", "othering", "projection", "tribalism"],
    upright: "Prejudice and scapegoating are active — projecting disowned qualities onto 'others' as a defense against self-examination.",
    reversed: "Recognizing the humanity in those previously othered. Projection receding as self-awareness grows.",
    description: "The Bigot sees in 'the other' what it cannot accept in itself. All prejudice is projection of disowned shadow material.",
    advice: "What qualities in others trigger your strongest judgments? Those very qualities live in you too, in some form. What are you not willing to see in yourself?"
  },
  {
    id: "shadow-27",
    name: "The Martyr",
    number: 27,
    category: "shadow",
    keywords: ["suffering", "sacrifice", "passive aggression", "victimhood by choice"],
    upright: "Suffering is being used as currency. The client may be sacrificing themselves to manipulate or control, or to feel noble and irreplaceable.",
    reversed: "Choosing to receive care and support without requiring suffering as the price. Releasing the identity of the long-suffering one.",
    description: "The Martyr makes suffering holy. By enduring enough, they feel they have earned love, respect, or power — and they make sure others know it.",
    advice: "What are you gaining by suffering? What story do you tell about how much you sacrifice? Is the suffering real, or is it a choice you're making?"
  },
  {
    id: "shadow-28",
    name: "The Thief",
    number: 28,
    category: "shadow",
    keywords: ["taking what isn't yours", "entitlement", "boundary violation", "stealing energy"],
    upright: "Something is being taken that doesn't belong — whether material, energetic, emotional, or in terms of credit and recognition.",
    reversed: "Learning to earn and receive through legitimate means. Releasing the belief that one must take rather than ask.",
    description: "The Thief takes because it doesn't believe it can receive through legitimate channels. Theft is a distorted form of need.",
    advice: "Where are you taking something that isn't freely given? What do you believe would happen if you asked directly for what you need?"
  },
  {
    id: "shadow-29",
    name: "The Hermit",
    number: 29,
    category: "shadow",
    keywords: ["isolation", "withdrawal", "fear of intimacy", "walls"],
    upright: "Protective walls have become a prison. The client has withdrawn so completely that genuine connection is impossible.",
    reversed: "Choosing selective vulnerability. Beginning to let trusted people past the walls. Solitude without isolation.",
    description: "The shadow Hermit confuses isolation with safety. Walls keep pain out, but they also keep love out. The ultimate loneliness.",
    advice: "When did you learn that being close to people was dangerous? Is that still true today? Who might be safe to let in, even just a little?"
  },
  {
    id: "shadow-30",
    name: "The Gossip",
    number: 30,
    category: "shadow",
    keywords: ["rumor", "triangulation", "indirect communication", "power through information"],
    upright: "Indirect communication and gossip are damaging relationships and trust. Information is being used as social currency.",
    reversed: "Choosing to communicate directly with those involved. Rebuilding trust through honest, face-to-face dialogue.",
    description: "The Gossip uses information as power and connection. Triangulating conversations through others rather than addressing issues directly.",
    advice: "Who are you talking about instead of to? What stops you from addressing the real issue directly with the person involved?"
  },
  {
    id: "shadow-31",
    name: "The Deserter",
    number: 31,
    category: "shadow",
    keywords: ["abandonment", "flight", "commitment-avoidance", "running away"],
    upright: "The pattern of abandoning — relationships, projects, commitments — when they become difficult or demand vulnerability.",
    reversed: "Choosing to stay. Learning that difficulty in relationships is not a signal to flee but an invitation to grow.",
    description: "The Deserter leaves before they can be left. Commitment triggers an almost physical need to flee — to relationships, jobs, places, or spiritual practices.",
    advice: "What is your pattern when things get hard? What would staying and working through it look like? Who or what have you abandoned that needed you to stay?"
  },
  {
    id: "shadow-32",
    name: "The Hoarder",
    number: 32,
    category: "shadow",
    keywords: ["clinging to the past", "inability to let go", "emotional clutter", "accumulation"],
    upright: "Inability to release — things, relationships, resentments, identities, or old stories. Clinging to what was at the expense of what could be.",
    reversed: "Beginning to release. Creating space through intentional letting go. What leaves makes room for what's coming.",
    description: "The Hoarder keeps everything out of fear that releasing it means losing the past, losing identity, or losing safety.",
    advice: "What are you holding onto that has outlived its usefulness? What would you need to believe to let it go? What might arrive if there were space?"
  },
  {
    id: "shadow-33",
    name: "The Denier",
    number: 33,
    category: "shadow",
    keywords: ["denial", "refusal to see truth", "magical thinking", "avoidance of reality"],
    upright: "Denial is operating as a defense mechanism. Something important is being actively refused acknowledgment.",
    reversed: "Reality is breaking through the defenses. The truth can no longer be avoided and is being faced with growing courage.",
    description: "The Denier refuses to see what is clearly there. Not through stupidity — but through the desperate need to protect a preferred version of reality.",
    advice: "What do you refuse to look at directly? What truth would change everything if you acknowledged it? What are you protecting yourself from knowing?"
  },
  {
    id: "shadow-34",
    name: "The Envier",
    number: 34,
    category: "shadow",
    keywords: ["envy", "resentment of others' success", "comparison", "lack consciousness"],
    upright: "Envy is corroding the client's peace and preventing them from celebrating their own path. Comparison is the thief of joy.",
    reversed: "Using envy as information — it shows us what we truly desire. Transforming comparison into inspiration.",
    description: "The Envier suffers over what others have. But envy is also a compass — it shows us exactly what we want but don't believe we can have.",
    advice: "Who are you envying right now? What specifically do they have that you want? Now ask: what stops you from pursuing that for yourself?"
  },
  {
    id: "shadow-35",
    name: "The Deceiver",
    number: 35,
    category: "shadow",
    keywords: ["inauthenticity", "false persona", "performing", "masks"],
    upright: "A false persona is being presented to the world. The gap between who the client is performing to be and who they actually are is causing suffering.",
    reversed: "Dropping the performance and choosing authenticity. The real self emerging from behind the constructed persona.",
    description: "The Deceiver has built a character they perform — competent, happy, successful, fine — while the real self hides behind the mask.",
    advice: "Who are you performing for? What mask do you wear most consistently? What would happen if people saw who you actually are?"
  },
  {
    id: "shadow-36",
    name: "The Seducer",
    number: 36,
    category: "shadow",
    keywords: ["manipulation through attraction", "charm as control", "seduction as power"],
    upright: "Seduction and charm are being used as tools of manipulation and control rather than genuine connection.",
    reversed: "Using authentic magnetism and charisma without the agenda of control. Charm in service of connection, not manipulation.",
    description: "The shadow Seducer uses attraction and charm as weapons — to control, distract, or manipulate rather than to genuinely connect.",
    advice: "When do you use your charm or attractiveness to get what you want from people? Is that genuine connection or strategic performance?"
  },
  {
    id: "shadow-37",
    name: "The Doormat",
    number: 37,
    category: "shadow",
    keywords: ["no boundaries", "inability to refuse", "resentment", "self-erasure"],
    upright: "Complete absence of healthy boundaries. The client has erased their needs, limits, and desires entirely in service of others.",
    reversed: "Beginning to assert gentle limits. Discovering that 'no' is a complete sentence and a profound act of self-respect.",
    description: "The Doormat has traded their self for approval, love, or safety. Being agreeable seems safer than asserting needs — until the resentment builds.",
    advice: "Where are you allowing treatment you know is not okay? What's the cost of your endless accommodation? What's one boundary you need to set today?"
  },
  {
    id: "shadow-38",
    name: "The Zealot",
    number: 38,
    category: "shadow",
    keywords: ["fanaticism", "extremism", "intolerance", "rigid belief"],
    upright: "Rigid, absolute beliefs are leaving no room for nuance, doubt, or the humanity of others who believe differently.",
    reversed: "Wisdom softening certainty. Making room for complexity and the validity of different perspectives.",
    description: "The Zealot has found their truth and will defend it against all comers. Absolute certainty is often the mask worn by profound inner doubt.",
    advice: "Where are you absolutely certain? What would it cost you to even entertain the possibility that you might be wrong? What is the certainty protecting?"
  },
  {
    id: "shadow-39",
    name: "The Conformist",
    number: 39,
    category: "shadow",
    keywords: ["following the crowd", "suppressing individuality", "fitting in", "fear of standing out"],
    upright: "Suppression of authentic self in order to fit in, belong, or avoid the discomfort of standing out.",
    reversed: "Reclaiming individual voice and perspective. Choosing authenticity over conformity even when it's uncomfortable.",
    description: "The Conformist has traded uniqueness for belonging. The price of fitting in is the self that doesn't fit.",
    advice: "In what areas of your life are you suppressing your authentic perspective to fit in? What would you do or say if you weren't afraid of being different?"
  },
  {
    id: "shadow-40",
    name: "The Nihilist",
    number: 40,
    category: "shadow",
    keywords: ["meaninglessness", "hopelessness", "cynicism", "existential despair"],
    upright: "Nihilistic despair is at work — a belief that nothing matters, nothing is worth trying, and hope is a delusion.",
    reversed: "Finding threads of meaning even in darkness. The will to live and create is beginning to stir again beneath the cynicism.",
    description: "The Nihilist has been so disappointed, so hurt, so disillusioned that it has concluded nothing is real or worth caring about.",
    advice: "When did you stop believing things could be better? What happened to hope? Even in nihilism, there is a wish — what are you secretly still wishing for?"
  },
  {
    id: "shadow-41",
    name: "The Imposter",
    number: 41,
    category: "shadow",
    keywords: ["impostor syndrome", "fraud", "performing a false self", "fear of being found out"],
    upright: "The client is performing a version of themselves that doesn't feel true — either faking competence or confidence they don't feel, or living a life that belongs to someone else's expectations.",
    reversed: "The performance is ending. The real self is beginning to emerge from behind the mask — tentatively, bravely.",
    description: "The Imposter has learned that the real self is not enough — and so constructs a more acceptable version. It is exhausting to maintain. Beneath the performance is always a person desperate to be seen as they truly are.",
    advice: "Where are you performing rather than being? Who would you be if you stopped needing to impress or convince anyone? The real you is the one worth knowing."
  },
  {
    id: "shadow-42",
    name: "The Betrayer",
    number: 42,
    category: "shadow",
    keywords: ["betrayal", "disloyalty", "treachery", "breaking trust"],
    upright: "Betrayal is present — either as perpetrator or victim. Trust has been broken. This shadow reveals the wound of disloyalty.",
    reversed: "Rebuilding trust — in self or others. Learning to trust again after betrayal, with appropriate discernment.",
    description: "The Betrayer breaks faith — with others, or with themselves. All betrayal of others begins as a betrayal of the self.",
    advice: "Have you betrayed someone — including yourself? What drove that choice? What would it take to make amends or restore trust?"
  },
  {
    id: "shadow-43",
    name: "The Puppet",
    number: 43,
    category: "shadow",
    keywords: ["being controlled", "loss of autonomy", "submission", "external locus of control"],
    upright: "The client is living by others' scripts — their expectations, values, and agendas — rather than their own authentic direction.",
    reversed: "Reclaiming authorship of one's own life. Cutting the strings and choosing a path from one's own values.",
    description: "The Puppet moves at the direction of others — parents, partners, culture, employers. The real self has never been allowed to choose.",
    advice: "Whose life are you living? Whose voice do you hear when you make choices? What would you choose if no one were watching or influencing you?"
  },
  {
    id: "shadow-44",
    name: "The Lost One",
    number: 44,
    category: "shadow",
    keywords: ["directionlessness", "confusion", "identity crisis", "not knowing"],
    upright: "The client is deeply lost — without direction, purpose, or a coherent sense of who they are or what they want.",
    reversed: "The beginning of orientation. A glimpse of direction. The confusion is lifting and something is becoming clearer.",
    description: "The Lost One wanders without a compass, uncertain of who they are, where they belong, or where they're going. The shadow of identity crisis.",
    advice: "Not knowing is a valid — even necessary — phase. What do you know for certain, right now, even if it's small? Start there. What feels alive in you?"
  }
];

export const archetypeCards: TarotCard[] = [
  {
    id: "archetype-1",
    name: "The Hero",
    number: 1,
    category: "archetype",
    keywords: ["courage", "quest", "overcoming", "strength"],
    upright: "The Hero's journey is active. The client is called to demonstrate courage and face challenges that will reveal their true strength.",
    reversed: "The Hero energy is blocked or turned inward. Burnout, arrogance, or the inability to ask for help is undermining the quest.",
    description: "The Hero archetype answers the call to adventure, faces trials, and returns transformed. It is our capacity for courage in the face of challenges.",
    advice: "What challenge is calling you right now? Accept the quest. Every hero faces moments of doubt — what matters is continuing despite them."
  },
  {
    id: "archetype-2",
    name: "The Innocent",
    number: 2,
    category: "archetype",
    keywords: ["purity", "trust", "optimism", "new beginnings"],
    upright: "The Innocent brings fresh eyes, trust, and optimism. A new beginning or a return to simple trust and hope is available.",
    reversed: "Naivety and over-trust are causing vulnerability. The innocent worldview is being shattered by experience.",
    description: "The Innocent sees the world with uncomplicated trust and hope. It represents the belief that life is fundamentally good and safe.",
    advice: "Where can you apply beginner's mind? What would you try if you didn't know how hard it was? Trust more than your past experience."
  },
  {
    id: "archetype-3",
    name: "The Sage",
    number: 3,
    category: "archetype",
    keywords: ["wisdom", "truth", "reflection", "knowledge"],
    upright: "The Sage offers wisdom, clarity, and the ability to discern truth. It is time to step back, reflect, and access deeper knowing.",
    reversed: "Wisdom is being hoarded rather than shared, or intellectualism is becoming a defense against lived experience.",
    description: "The Sage seeks truth and wisdom above all. It reflects, synthesizes experience into understanding, and serves as a guide for others.",
    advice: "What do you already know that you haven't been willing to act on? The Sage's wisdom lives in you. Trust your knowing."
  },
  {
    id: "archetype-4",
    name: "The Explorer",
    number: 4,
    category: "archetype",
    keywords: ["adventure", "freedom", "discovery", "authenticity"],
    upright: "The Explorer is restless with possibilities. Adventure, discovery, and the pursuit of an authentic path are calling.",
    reversed: "Restlessness becoming aimless wandering. The explorer's freedom-seeking is preventing depth, commitment, or rootedness.",
    description: "The Explorer must discover — new territories, new ideas, new aspects of the self. Restlessness is its fuel and authenticity is its compass.",
    advice: "Where are you playing it safe when you long for adventure? What unexplored territory is calling you — internal or external?"
  },
  {
    id: "archetype-5",
    name: "The Creator",
    number: 5,
    category: "archetype",
    keywords: ["creativity", "vision", "originality", "manifestation"],
    upright: "Creative power is available. It is time to bring something new into being — to express, build, or innovate.",
    reversed: "Creative blocks or perfectionism are preventing manifestation. Self-doubt is strangling the creative impulse.",
    description: "The Creator brings new things into being through vision and skill. It is driven by the need to express what exists within.",
    advice: "What wants to be created through you right now? Start before you're ready. Creation requires mess and courage."
  },
  {
    id: "archetype-6",
    name: "The Caregiver",
    number: 6,
    category: "archetype",
    keywords: ["nurturing", "compassion", "service", "protection"],
    upright: "Nurturing and compassionate service are called for. The Caregiver's gift of care and attention is needed.",
    reversed: "Martyrdom, burnout, or enabling is masquerading as care. Whose needs are actually being met here?",
    description: "The Caregiver's deepest drive is to protect and nurture others. At its best, it gives from abundance. At its worst, it gives from depletion.",
    advice: "Are you caring for others from fullness or emptiness? Sustainable care requires that you first be cared for. What do you need right now?"
  },
  {
    id: "archetype-7",
    name: "The Ruler",
    number: 7,
    category: "archetype",
    keywords: ["leadership", "responsibility", "order", "power"],
    upright: "Leadership, authority, and the responsibility of power are central. It is time to take charge with integrity and clarity.",
    reversed: "Authoritarianism, rigidity, or abuse of power is undermining the Ruler's effectiveness. Control has replaced leadership.",
    description: "The Ruler takes responsibility for the wellbeing of the whole — their realm, their community, their domain. Power in service of order.",
    advice: "Where is leadership needed and you haven't stepped up? What would responsible leadership look like in your current situation?"
  },
  {
    id: "archetype-8",
    name: "The Magician",
    number: 8,
    category: "archetype",
    keywords: ["transformation", "manifestation", "skill", "power to change"],
    upright: "The Magician's power of transformation is available. Resources, skills, and will are aligned. What you desire can be made real.",
    reversed: "Manipulation, trickery, or the misuse of skill and power. Power is being used without integrity.",
    description: "The Magician transforms reality through skill, knowledge, and will. It understands that transformation is always possible.",
    advice: "You have more power to change your situation than you are currently using. What skill or resource have you been overlooking? Apply what you have."
  },
  {
    id: "archetype-9",
    name: "The Lover",
    number: 9,
    category: "archetype",
    keywords: ["passion", "intimacy", "beauty", "commitment"],
    upright: "The Lover's energy brings passion, deep connection, and commitment. What do you love enough to commit to fully?",
    reversed: "Obsession, loss of self in relationship, or fear of intimacy. Passion without boundaries or wisdom.",
    description: "The Lover commits to what it loves — people, work, causes, beauty. It brings passion, intimacy, and the willingness to be changed by love.",
    advice: "What do you love that you haven't been fully committing to? Love asks for presence, not perfection. Show up for what matters."
  },
  {
    id: "archetype-10",
    name: "The Jester",
    number: 10,
    category: "archetype",
    keywords: ["humor", "playfulness", "truth-telling", "lightness"],
    upright: "The Jester brings laughter, play, and the courage to speak uncomfortable truths through humor. Lighten up.",
    reversed: "Using humor to avoid genuine feeling or hide truth. Cynicism and sarcasm replacing authentic joy.",
    description: "The Jester knows that laughter is medicine and that the truth is best delivered with a wink. It refuses to take itself — or anything — too seriously.",
    advice: "What would happen if you stopped taking this situation so seriously? Where can you find the absurdity or the levity that's available right now?"
  },
  {
    id: "archetype-11",
    name: "The Orphan",
    number: 11,
    category: "archetype",
    keywords: ["independence", "resilience", "belonging", "solidarity"],
    upright: "The Orphan archetype brings resilience, survivor's strength, and the drive to find belonging and build community.",
    reversed: "Victim mentality, refusing to grow beyond original wounding, or the cynicism of someone who has stopped trusting.",
    description: "Having had to fend for themselves, the Orphan develops resilience and street wisdom. It seeks belonging and creates community.",
    advice: "What strength have you developed because you had to? Your orphan experience has made you more capable than you know. What community are you building?"
  },
  {
    id: "archetype-12",
    name: "The Warrior",
    number: 12,
    category: "archetype",
    keywords: ["discipline", "assertion", "boundary-setting", "fighting for values"],
    upright: "The Warrior's energy is needed — to set firm limits, fight for what matters, or bring discipline and commitment to a challenge.",
    reversed: "Aggression without direction, violence, or the Warrior's discipline becoming ruthless control and dominance.",
    description: "The Warrior uses strength and skill in service of a cause greater than itself. It fights for values, sets limits, and maintains discipline.",
    advice: "What are you willing to fight for? What boundary needs defending? Summon your warrior — not for war, but for what truly matters."
  },
  {
    id: "archetype-13",
    name: "The Trickster",
    number: 13,
    category: "archetype",
    keywords: ["disruption", "boundary-crossing", "creativity", "shapeshifting"],
    upright: "The Trickster disrupts fixed patterns, crosses boundaries, and creates unexpected openings. A creative solution lurks in the chaos.",
    reversed: "Deception, betrayal of trust, or using Trickster energy to harm rather than transform.",
    description: "The Trickster breaks rules that need breaking. It crosses boundaries to create new possibilities, often through chaos and disruption.",
    advice: "What rigid rule or fixed pattern is keeping you stuck? The Trickster's wisdom says: break it, cross it, subvert it. What unexpected move is available?"
  },
  {
    id: "archetype-14",
    name: "The Great Mother",
    number: 14,
    category: "archetype",
    keywords: ["fertility", "abundance", "unconditional love", "birth and death"],
    upright: "The Great Mother's energy of unconditional love, abundance, and creativity is available. Nurture what you want to grow.",
    reversed: "The devouring mother — smothering, controlling love. Overprotection that stunts growth.",
    description: "The Great Mother encompasses all of life and death, creation and destruction, nurturing and releasing. She is the source of unconditional love.",
    advice: "What needs to be nurtured right now? What needs to be released so something new can be born? The Great Mother holds both."
  },
  {
    id: "archetype-15",
    name: "The Divine Child",
    number: 15,
    category: "archetype",
    keywords: ["potential", "new beginning", "wholeness", "wonder"],
    upright: "The Divine Child represents unlimited potential and a new beginning that contains the seed of wholeness. Something precious is being born.",
    reversed: "Refusing to grow up, or the crushing of potential and innocence before it can develop.",
    description: "The Divine Child holds the promise of something new and whole. It represents the potential self, the beginning of a new cycle.",
    advice: "What new thing is beginning in you? What nascent possibility needs protection and nurturing right now? Don't rush it. Let it grow."
  },
  {
    id: "archetype-16",
    name: "The Shape-Shifter",
    number: 16,
    category: "archetype",
    keywords: ["transformation", "adaptability", "mystery", "changeability"],
    upright: "Transformation is underway. The ability to change form, perspective, or identity is a gift in this situation. Flexibility is power.",
    reversed: "Inauthenticity or chameleon-like behavior that has lost connection to any authentic center.",
    description: "The Shape-Shifter embodies transformation and adaptability. It can become what the moment requires, moving fluidly between states.",
    advice: "What needs to transform in you to meet this moment? What have you been holding onto that no longer fits who you're becoming?"
  },
  {
    id: "archetype-17",
    name: "The Alchemist",
    number: 17,
    category: "archetype",
    keywords: ["transformation", "integration", "base to gold", "transmutation"],
    upright: "The Alchemist's gift is turning lead to gold — transforming suffering, shadow, and difficulty into wisdom and gold.",
    reversed: "Getting lost in the process of transformation without completing it. Endless transformation without integration.",
    description: "The Alchemist knows how to transform the base into the precious. It sees gold in the lead, medicine in the wound.",
    advice: "What difficult experience in your life is ready to be transformed into wisdom? What is the gold inside this particular kind of suffering?"
  },
  {
    id: "archetype-18",
    name: "The Mystic",
    number: 18,
    category: "archetype",
    keywords: ["union with the divine", "contemplation", "transcendence", "spiritual depth"],
    upright: "The Mystic seeks and finds union — with the divine, with nature, with the deepest self. Spiritual experience and transcendence are available.",
    reversed: "Spiritual bypass — using spiritual practice to avoid rather than integrate. Head in the clouds, feet off the ground.",
    description: "The Mystic seeks the direct experience of the divine — not through doctrine but through union. Contemplation, prayer, ecstasy.",
    advice: "Where are you seeking spiritual experience right now? Are you integrating it or using it to escape? Spirit lives in the body and in ordinary life."
  },
  {
    id: "archetype-19",
    name: "The Prophet",
    number: 19,
    category: "archetype",
    keywords: ["vision", "speaking truth", "foresight", "divine message"],
    upright: "The Prophet carries a vision or truth that needs to be spoken. The courage to voice what is seen is being called for.",
    reversed: "False prophecy, delusion, or speaking as prophet when one is only speaking for oneself.",
    description: "The Prophet sees what others don't yet see and carries the responsibility to speak it — even when the message is unwelcome.",
    advice: "What do you see clearly that others are missing? What truth are you being called to speak even though it's uncomfortable?"
  },
  {
    id: "archetype-20",
    name: "The Healer",
    number: 20,
    category: "archetype",
    keywords: ["healing", "restoration", "wholeness", "medicine"],
    upright: "Healing is the theme. The Healer archetype brings restoration, wholeness, and the ability to tend to what is wounded.",
    reversed: "The wounded healer who hasn't healed themselves, or giving healing to others while neglecting one's own wounds.",
    description: "The Healer carries medicine for others' wounds. The deepest healers heal because they have been wounded and have found their way through.",
    advice: "Where is healing needed? In yourself or in your relationships? You cannot pour from an empty vessel. Attend to your own wounds first."
  },
  {
    id: "archetype-21",
    name: "The Teacher",
    number: 21,
    category: "archetype",
    keywords: ["education", "guidance", "passing wisdom", "mentorship"],
    upright: "The Teacher's gift is to pass wisdom and light the path. This may involve teaching or finding a teacher. Knowledge is ready to be shared.",
    reversed: "The pedantic teacher who no longer learns, or who teaches from ego rather than service.",
    description: "The Teacher lights the way by sharing what they've learned. Teaching is one of the most profound forms of service — and of learning.",
    advice: "What have you learned that someone else needs to hear? Or: who do you need to find to guide you right now? What is ready to be taught or learned?"
  },
  {
    id: "archetype-22",
    name: "The Priest/Priestess",
    number: 22,
    category: "archetype",
    keywords: ["sacred service", "ritual", "intermediary", "the holy"],
    upright: "Sacred service and the ability to hold space for others' spiritual experience. Ritual, ceremony, and the sacred dimension of life are present.",
    reversed: "Spiritual abuse, misuse of sacred trust, or priesthood as performance rather than genuine service.",
    description: "The Priest/Priestess serves as intermediary between human and divine. They hold sacred space for others' encounters with the holy.",
    advice: "What in your life deserves to be approached with more reverence? How can you make the ordinary sacred? What ceremony marks your current transition?"
  },
  {
    id: "archetype-23",
    name: "The Sovereign",
    number: 23,
    category: "archetype",
    keywords: ["self-governance", "nobility", "dignity", "inner authority"],
    upright: "The Sovereign governs their own inner kingdom with wisdom and dignity. Self-mastery and inner authority are available.",
    reversed: "Loss of self-governance through addiction, compulsion, or surrendering authority to others.",
    description: "The Sovereign is the inner king or queen who rules not over others but over the self. True sovereignty is self-governance.",
    advice: "Who is governing your inner life right now — you or your impulses? What would dignified, self-governed leadership of your own life look like?"
  },
  {
    id: "archetype-24",
    name: "The Wanderer",
    number: 24,
    category: "archetype",
    keywords: ["journey", "transition", "between worlds", "pilgrim"],
    upright: "The Wanderer is between chapters. This transition, although uncomfortable, is purposeful. The journey itself is the destination.",
    reversed: "Wandering without purpose or direction. Restlessness that has become aimlessness.",
    description: "The Wanderer moves through the world in a state of sacred transition, belonging fully to no one place. It is the pilgrim, between the old and new.",
    advice: "You are in transition. Resist the urge to arrive too quickly. What are you learning on this stretch of the path?"
  },
  {
    id: "archetype-25",
    name: "The Scribe",
    number: 25,
    category: "archetype",
    keywords: ["record-keeping", "storytelling", "witnessing", "legacy"],
    upright: "The Scribe witnesses and records. Telling your story, bearing witness to truth, or honoring the past through documentation is being called for.",
    reversed: "Rewriting history, distorting the record, or telling stories that serve ego rather than truth.",
    description: "The Scribe preserves knowledge, tells stories, and bears witness. Through recording, nothing is lost — and everything can be understood.",
    advice: "What story needs to be told or recorded right now? Whose truth needs a witness? What legacy are you leaving through the stories you tell?"
  },
  {
    id: "archetype-26",
    name: "The Guardian",
    number: 26,
    category: "archetype",
    keywords: ["protection", "boundaries", "gatekeeping", "stewardship"],
    upright: "The Guardian stands at the threshold and protects what is sacred. Protective boundaries and stewardship are called for.",
    reversed: "Overprotection that becomes imprisonment, or abandoning guardianship of what needs protection.",
    description: "The Guardian protects thresholds and sacred spaces. It knows what must be kept safe and what must not be allowed passage.",
    advice: "What needs your protection right now? What boundaries are necessary to preserve what is precious? What are you responsible for guarding?"
  },
  {
    id: "archetype-27",
    name: "The Judge (Light)",
    number: 27,
    category: "archetype",
    keywords: ["discernment", "wisdom", "justice", "fair evaluation"],
    upright: "The Judge archetype brings fair discernment, wisdom, and the ability to see clearly without bias. Justice and right judgment are available.",
    reversed: "Judgment becoming harsh condemnation. The scales of justice tipping into severity.",
    description: "The Judge in its light form brings wisdom to difficult decisions. It discerns without condemning, evaluates without cruelty.",
    advice: "What situation requires a clear, fair judgment right now? Can you assess this without either sentimentality or harshness? What is truly just here?"
  },
  {
    id: "archetype-28",
    name: "The Companion",
    number: 28,
    category: "archetype",
    keywords: ["friendship", "loyalty", "support", "walking alongside"],
    upright: "The Companion archetype brings loyal, devoted presence. The gift of walking alongside someone through their journey is being offered or needed.",
    reversed: "Codependency or losing oneself in service to another's journey at the expense of one's own.",
    description: "The Companion is the devoted friend, the loyal presence. It doesn't fix or advise — it simply shows up and stays.",
    advice: "Who needs you to simply show up and stay beside them right now? Or: who is doing that for you, and are you letting them?"
  },
  {
    id: "archetype-29",
    name: "The Inventor",
    number: 29,
    category: "archetype",
    keywords: ["innovation", "problem-solving", "breakthrough", "ingenuity"],
    upright: "The Inventor's energy brings ingenuity and breakthrough. An innovative solution is available. Think differently about the problem.",
    reversed: "Innovation for its own sake, or the inability to move from idea to implementation.",
    description: "The Inventor sees problems as invitations and creates novel solutions. It thinks laterally, combines ideas in new ways, and makes breakthroughs.",
    advice: "What problem are you approaching with the same thinking that created it? What completely different approach might crack it open?"
  },
  {
    id: "archetype-30",
    name: "The Visionary",
    number: 30,
    category: "archetype",
    keywords: ["future-seeing", "possibility", "inspiration", "leadership through vision"],
    upright: "The Visionary can see what is possible before it exists. Leadership through inspiration and a compelling vision of the future.",
    reversed: "Vision without grounding in reality, or inspiring others while unable to execute oneself.",
    description: "The Visionary perceives what does not yet exist and draws others toward it. Vision is the gift — making it real requires all the other archetypes.",
    advice: "What possible future are you seeing that others aren't? What vision needs to be articulated, even if the path to it isn't yet clear?"
  },
  {
    id: "archetype-31",
    name: "The Servant",
    number: 31,
    category: "archetype",
    keywords: ["humble service", "devotion", "contribution", "working for others"],
    upright: "Humble service and devotion are the highest calling right now. Contributing to something greater than yourself brings fulfillment.",
    reversed: "Service from martyrdom or servility. Confusing self-erasure for humility or devotion.",
    description: "The Servant archetype — at its highest — is pure devotion and contribution. Think Mother Teresa, not indentured servitude. Service as sacred calling.",
    advice: "What are you being called to serve right now? Is your service freely given from love or resentfully given from obligation?"
  },
  {
    id: "archetype-32",
    name: "The Elder",
    number: 32,
    category: "archetype",
    keywords: ["elderhood", "earned wisdom", "legacy", "honoring age"],
    upright: "The Elder brings the wisdom of experience and the authority of time. Claiming one's elder status or honoring elders is called for.",
    reversed: "Refusing to age or claim the wisdom that comes with experience. Refusing the mantle of elderhood.",
    description: "The Elder has earned their wisdom through living, failing, surviving, and integrating. They no longer need to prove themselves.",
    advice: "What wisdom have you earned through your years and struggles? What knowledge do only you carry because of what you've lived? Share it."
  },
  {
    id: "archetype-33",
    name: "The Ascetic",
    number: 33,
    category: "archetype",
    keywords: ["renunciation", "simplicity", "discipline", "inner richness"],
    upright: "Voluntary simplicity, discipline, and renunciation of the inessential to focus on what truly matters. Less is more.",
    reversed: "Excessive self-denial or asceticism as punishment. Confusing deprivation with spiritual advancement.",
    description: "The Ascetic voluntarily releases what is not essential to focus completely on what is. Renunciation from strength, not deprivation.",
    advice: "What unnecessary complexity or excess could you release to make space for what truly matters? What fast (from food, technology, noise) would serve you?"
  },
  {
    id: "archetype-34",
    name: "The Seeker",
    number: 34,
    category: "archetype",
    keywords: ["the search", "yearning", "pilgrimage", "longing"],
    upright: "The Seeker is on a search for something essential — truth, God, self, love, meaning. The quest itself is the point.",
    reversed: "Seeking as avoidance of finding. The search without openness to arrival or conclusion.",
    description: "The Seeker is always moving toward something essential. It doesn't seek with the mind — it seeks with the soul.",
    advice: "What are you genuinely seeking right now? Go toward it. The seeking is holy, but are you also open to arriving?"
  },
  {
    id: "archetype-35",
    name: "The Wounded Healer",
    number: 35,
    category: "archetype",
    keywords: ["healing from wounds", "empathy from experience", "medicine from suffering", "Chiron"],
    upright: "Your wounds are your medicine. The capacity to help others comes precisely from what you have survived and integrated.",
    reversed: "Identifying so completely with the wound that healing feels like a betrayal of identity.",
    description: "The Wounded Healer (Chiron) serves others from the wisdom of their own suffering. The wound becomes the gift — but only if it has been faced.",
    advice: "Which of your wounds has become your greatest source of wisdom or empathy? How are you using what you've suffered in service to others?"
  },
  {
    id: "archetype-36",
    name: "The Divine Feminine",
    number: 36,
    category: "archetype",
    keywords: ["receptivity", "intuition", "cycles", "embodiment"],
    upright: "The Divine Feminine brings receptivity, intuition, cyclical wisdom, and embodied knowing. It is time to receive, not just do.",
    reversed: "Suppression of the feminine — in self or culture. Overvaluing action, linearity, and rationality at the expense of intuition.",
    description: "The Divine Feminine embodies all that is cyclical, intuitive, receptive, and embodied. It knows without knowing how it knows.",
    advice: "Where are you forcing rather than allowing? What does your body know that your mind is overriding? Can you slow down and receive?"
  },
  {
    id: "archetype-37",
    name: "The Divine Masculine",
    number: 37,
    category: "archetype",
    keywords: ["action", "protection", "direction", "presence"],
    upright: "The Divine Masculine brings focused action, presence, protection, and direction. It is time to act decisively and with full presence.",
    reversed: "Toxic masculinity — control, suppression of emotion, aggression. Or absence of the masculine: passivity and lack of direction.",
    description: "The Divine Masculine at its best is protector, provider, and full presence. It acts from love, not from fear or the need to dominate.",
    advice: "Where is decisive, protective, directional action needed right now? Step forward with full presence. What would the highest masculine look like here?"
  },
  {
    id: "archetype-38",
    name: "The Soul",
    number: 38,
    category: "archetype",
    keywords: ["essence", "the deepest self", "authentic core", "beyond ego"],
    upright: "Contact with the deepest, most authentic self is available. Something beyond ego is speaking. Listen.",
    reversed: "Disconnection from the essential self. Living so far from one's soul that its voice cannot be heard.",
    description: "The Soul is who we are beneath all the roles, masks, and stories. It doesn't grow or diminish — it simply is. Contact with the soul is the goal.",
    advice: "Beneath all your roles and identities, who are you? What does your deepest self want — not your ego, not your conditioning, but your soul?"
  },
  {
    id: "archetype-39",
    name: "The Fool",
    number: 39,
    category: "archetype",
    keywords: ["new beginning", "leap of faith", "fearlessness", "trust"],
    upright: "The Fool's energy invites a fearless leap into the unknown. Trust, new beginning, and the willingness to risk.",
    reversed: "Recklessness without grounding, or refusing the leap out of excessive caution. Both fool's extremes.",
    description: "The Fool stands at the edge of the cliff, about to step off into the unknown. The beginning of every hero's journey. Trust the abyss.",
    advice: "What leap are you being called to take right now? The Fool doesn't look before leaping — not because they're stupid, but because they trust the journey."
  },
  {
    id: "archetype-40",
    name: "The King",
    number: 40,
    category: "archetype",
    keywords: ["benevolent power", "abundance", "order", "blessing"],
    upright: "The King energy brings benevolent power, the ability to order one's realm, and the capacity to bless and empower others.",
    reversed: "The tyrant king — power used to dominate rather than empower. Or the weakened king who has abandoned his realm.",
    description: "The King at his highest empowers all in his realm to flourish. He rules from strength, not fear, and blesses rather than hoards.",
    advice: "What realm are you responsible for ordering right now? Are you ruling from abundance or from scarcity? Who needs your blessing and empowerment?"
  },
  {
    id: "archetype-41",
    name: "The Queen",
    number: 41,
    category: "archetype",
    keywords: ["authority", "grace", "sovereignty", "nurturing power"],
    upright: "The Queen energy brings authority with grace, sovereignty over her own realm, and the capacity to nurture and lead simultaneously.",
    reversed: "The Queen who rules through manipulation, or who abdicates her power and grace.",
    description: "The Queen governs with both authority and compassion. She knows her own worth and acts from that knowing.",
    advice: "Are you claiming your full authority in this situation? How would a queen — dignified, clear, compassionate — handle what you're facing right now?"
  },
  {
    id: "archetype-42",
    name: "The Bridge-Builder",
    number: 42,
    category: "archetype",
    keywords: ["connection", "spanning differences", "mediation", "integration"],
    upright: "The Bridge-Builder connects what has been separated. Mediation, integration, and the spanning of differences are being called for.",
    reversed: "Taking sides rather than building bridges. Or trying to connect what genuinely needs to remain separate.",
    description: "The Bridge-Builder spans chasms — between people, between opposing parts of self, between worlds. Connection is its gift.",
    advice: "What divided parts of yourself or your world need a bridge built between them? What connection would be transformative right now?"
  },
  {
    id: "archetype-43",
    name: "The Ancestor",
    number: 43,
    category: "archetype",
    keywords: ["lineage", "inherited patterns", "ancestral wisdom", "roots"],
    upright: "Ancestral wisdom and lineage are being accessed. The gifts and wounds of your ancestry are present and available for healing or harvest.",
    reversed: "Being unconsciously controlled by ancestral patterns or compulsively repeating generational trauma.",
    description: "The Ancestor carries both the gifts and the unhealed wounds of the lineage. We either heal these patterns or pass them forward.",
    advice: "What did you inherit from your family — in terms of gifts, beliefs, and wounds? Which patterns are you ready to transform or pass on with intention?"
  },
  {
    id: "archetype-44",
    name: "The Phoenix",
    number: 44,
    category: "archetype",
    keywords: ["resurrection", "rebirth", "rising from ashes", "transformation through destruction"],
    upright: "The Phoenix signals a cycle of death and rebirth. What has burned away is making space for a new and more authentic self to rise.",
    reversed: "Refusing the death that precedes rebirth. Clinging to ashes instead of rising.",
    description: "The Phoenix must die completely before it can be reborn. The burning is not punishment — it is purification. Something new and truer is rising.",
    advice: "What part of you has burned down recently? Don't rush the rising — the ashes still hold medicine. What new self is beginning to emerge from the fire?"
  }
];

export const transformationCards: TarotCard[] = [
  {
    id: "transformation-1",
    name: "Awareness",
    number: 1,
    category: "transformation",
    keywords: ["seeing clearly", "waking to what is", "witnessing", "conscious attention"],
    upright: "The beginning of all transformation is awareness — the capacity to witness what is actually happening inside and around you, without flinching or turning away. Something is becoming visible that needs to be seen.",
    reversed: "Selective awareness — seeing what is convenient while avoiding what is uncomfortable. Or overwhelming awareness without the capacity to process it.",
    description: "Awareness is the first light of transformation. It does not fix anything by itself — but without it, nothing can change. To become aware of a pattern is already to begin loosening its grip.",
    advice: "What are you now noticing that you previously couldn't or wouldn't see? What does this awareness make possible? Let the seeing be enough for now — action will come when it's ready."
  },
  {
    id: "transformation-2",
    name: "Acceptance",
    number: 2,
    category: "transformation",
    keywords: ["allowing what is", "releasing resistance", "surrendering to reality", "peace with the present"],
    upright: "Acceptance of what is — not resignation, but a profound peace with reality as it is. The resistance to what cannot be changed is releasing. This is the ground from which true transformation grows.",
    reversed: "Confusing acceptance with passivity or giving up. Or bypassing the necessary grief and anger to reach a false peace.",
    description: "Acceptance is radical. It does not mean agreeing with what happened or endorsing what is. It means ceasing to fight with reality — and in that ceasing, finding the energy that was previously locked in resistance.",
    advice: "What are you still resisting that you cannot actually change? What would it feel like to say 'this is what is' without immediately trying to fix or escape it? Acceptance is the ground — not the ceiling."
  },
  {
    id: "transformation-3",
    name: "Responsibility",
    number: 3,
    category: "transformation",
    keywords: ["owning your part", "response-ability", "agency", "ending blame"],
    upright: "Responsibility is being called for — not guilt, not self-punishment, but the mature claim of authorship over your own life. Something is asking you to stop waiting for external change and recognise your own power to respond.",
    reversed: "Responsibility collapsing into shame or self-blame. Or the opposite — continuing to locate the source of suffering entirely outside the self.",
    description: "Response-ability: the ability to respond. This card is about reclaiming the power that is given away in blame — whether of others or of oneself. It is about standing in your own agency with clear eyes.",
    advice: "In this situation, what is genuinely yours to own? Not everything — but something. What would change if you moved from 'this happened to me' to 'what can I do with this'?"
  },
  {
    id: "transformation-4",
    name: "Forgiveness",
    number: 4,
    category: "transformation",
    keywords: ["releasing the past", "ending the story", "freedom through letting go", "self-forgiveness"],
    upright: "Forgiveness — of self, of another, of life — is the transformation being called for. Not condoning what happened, not reconciling with the one who caused harm, but releasing yourself from the prison of the past.",
    reversed: "Premature forgiveness that bypasses genuine grieving and anger. Or mistaking forgiveness for reconciliation — they are not the same.",
    description: "Forgiveness is not a feeling that arrives when you're ready. It is a choice, made again and again, to stop letting the past determine the present. It is medicine for the one who forgives, not the one forgiven.",
    advice: "Who or what are you ready to release through forgiveness — including yourself? What would you be free to do or feel if you were no longer carrying this? You don't have to feel forgiving to choose it."
  },
  {
    id: "transformation-5",
    name: "Courage",
    number: 5,
    category: "transformation",
    keywords: ["bravery", "facing fear", "bold action", "heart-strength"],
    upright: "Courage is being called for — not the absence of fear, but the willingness to move forward despite it. Something real and important requires your bravery right now.",
    reversed: "Letting fear make decisions. Choosing safety over authenticity. Courage being confused with recklessness.",
    description: "The word 'courage' comes from the French 'coeur' — heart. True courage is not fearlessness but heart-strength: the capacity to act from the deepest place in you even when your hands are shaking.",
    advice: "What would you do right now if you knew you could not fail? What would you do even if you might fail? That gap is where courage lives. Take one step."
  },
  {
    id: "transformation-6",
    name: "Boundaries",
    number: 6,
    category: "transformation",
    keywords: ["limits", "self-respect", "saying no", "sacred space"],
    upright: "The time has come to establish, hold, or strengthen a boundary. A limit is needed — not as a wall to keep love out, but as a fence that defines where you end and another begins.",
    reversed: "Walls instead of boundaries. Using protection to prevent intimacy rather than to enable it. Or total absence of limits.",
    description: "Boundaries are the architecture of the self. Without them, we cannot know where we end and another begins. A true boundary is not a punishment — it is a declaration of self-respect.",
    advice: "What situation requires a clear limit right now? Name it specifically. A boundary without a consequence is just a wish. What will you actually do if the limit is crossed?"
  },
  {
    id: "transformation-7",
    name: "Compassion",
    number: 7,
    category: "transformation",
    keywords: ["tender heart", "self-compassion", "suffering met with love", "kindness"],
    upright: "Compassion — for self, for another, for the shared human condition — is the medicine this moment needs. Someone (perhaps you) needs to be met with tenderness rather than judgment.",
    reversed: "Compassion without discernment, enabling harm under the name of love. Or the inability to extend compassion to oneself.",
    description: "Compassion is not pity — it is the willingness to feel what another feels without losing yourself in it. It begins always with the self. We cannot give what we have not first offered inward.",
    advice: "Who needs compassion right now — you or someone else? What would it feel like to say to yourself: 'Of course this hurts. Of course you're struggling. That's human'?"
  },
  {
    id: "transformation-8",
    name: "Trust",
    number: 8,
    category: "transformation",
    keywords: ["faith", "surrender", "releasing control", "trusting life"],
    upright: "Life is asking you to trust — in yourself, in another, in the unfolding of events. The grip of control is loosening in service of something wiser. Let go.",
    reversed: "Misplaced trust in an untrustworthy source. Or the inability to trust even what is genuinely safe — cynicism masquerading as wisdom.",
    description: "Trust is not naive — it is earned through discernment. And ultimately it must extend beyond what we can control: a trust in the intelligence of life itself, of becoming, of the path.",
    advice: "What are you gripping so tightly right now? What would happen if you released the outcome and trusted the process? What would you need to believe for that to be possible?"
  },
  {
    id: "transformation-9",
    name: "Integration",
    number: 9,
    category: "transformation",
    keywords: ["wholeness", "bringing together", "accepting all parts", "synthesis"],
    upright: "Integration of previously separated or rejected parts of the self is underway. The exile is coming home. Wholeness is being claimed — not by fixing, but by welcoming.",
    reversed: "Premature integration before genuine processing. Or continuing to exile the very parts of self that most need acceptance and compassion.",
    description: "Integration means welcoming all the parts of the self — light and shadow, wounded and whole — into the same home. Nothing is to be cast out. The self that integrates everything becomes unshakeable.",
    advice: "What part of yourself are you still rejecting or hiding? What would it feel like to say 'welcome, you belong here too' to that part? Wholeness includes everything — especially the parts you're ashamed of."
  },
  {
    id: "transformation-10",
    name: "Authenticity",
    number: 10,
    category: "transformation",
    keywords: ["true self", "dropping the mask", "genuine expression", "being real"],
    upright: "The mask is ready to come off. A deeper, more authentic self is pushing through the performance. What is real in you is demanding to be expressed, even at the cost of approval.",
    reversed: "Returning to the mask because authenticity felt too vulnerable or costly. Or mistaking a new persona for genuine authenticity.",
    description: "Authenticity is not a destination — it is a daily practice of choosing the real over the performed. It requires ongoing courage because the world often rewards the mask and punishes what's underneath.",
    advice: "In what area of your life are you performing rather than being? What would the real, unfiltered you say or do in this situation? What would it cost? What would it free?"
  },
  {
    id: "transformation-11",
    name: "Liberation",
    number: 11,
    category: "transformation",
    keywords: ["freedom", "release", "breaking chains", "emancipation"],
    upright: "Liberation is here — from a story, a relationship, a belief, a pattern that has kept you small. The chains are breaking. What felt permanent is dissolving.",
    reversed: "Freedom that frightens — refusing liberation because the prison has become familiar. Or premature release before the inner work is complete.",
    description: "Liberation is not just external freedom — it is the inner release from the stories, identities, and beliefs that imprisoned the self. True liberation is terrifying because it removes all excuses.",
    advice: "What has been keeping you bound that you are now ready to release? What belief, story, or relationship has served as your prison? Liberation is available. Are you ready for what freedom requires of you?"
  },
  {
    id: "transformation-12",
    name: "Awakening",
    number: 12,
    category: "transformation",
    keywords: ["consciousness shift", "seeing clearly", "waking up", "irreversible knowing"],
    upright: "A profound awakening is complete. Consciousness has shifted. What was previously unseen is now permanently, irreversibly visible. You cannot unknow what you now know.",
    reversed: "Resisting the awakening. Trying desperately to return to sleep after glimpsing truth — but the light cannot be unseen.",
    description: "Awakening is the culmination of the transformation journey — the moment when the self that has gone through the fire emerges with new eyes. It is not the end. It is the beginning of everything that matters.",
    advice: "What are you now seeing with completely new eyes? What has permanently changed in how you see yourself, others, or the world? Let the awakening land. Let it change you. This is what you came here for."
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
