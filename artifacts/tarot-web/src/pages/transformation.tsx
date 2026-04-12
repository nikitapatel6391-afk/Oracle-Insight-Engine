import { useState } from "react";
import { Sparkles, Download, RefreshCw, Search, RotateCcw, ChevronDown, ChevronUp, Eye } from "lucide-react";
import { shadowCards, archetypeCards, transformationCards, TarotCard, categoryInfo } from "@/data/cards";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { generateClientReportHTML, openReportForPrint, FullReading, CardReading } from "@/utils/reportGenerator";

interface PositionDef {
  label: string;
  sublabel: string;
  category: "shadow" | "archetype" | "transformation";
  group: string;
}

interface PlacedCard {
  card: TarotCard;
  isReversed: boolean;
}

const POSITIONS: PositionDef[] = [
  { label: "Current Archetype", sublabel: "Who you are showing up as right now", category: "archetype", group: "You" },
  { label: "Shadow from Mother", sublabel: "The pattern absorbed most directly from your mother", category: "shadow", group: "Primary Shadows" },
  { label: "Shadow from Father", sublabel: "The pattern absorbed most directly from your father", category: "shadow", group: "Primary Shadows" },
  { label: "Mother's Mother", sublabel: "The shadow her mother carried", category: "shadow", group: "Lineage" },
  { label: "Mother's Father", sublabel: "The shadow her father carried", category: "shadow", group: "Lineage" },
  { label: "Father's Mother", sublabel: "The shadow his mother carried", category: "shadow", group: "Lineage" },
  { label: "Father's Father", sublabel: "The shadow his father carried", category: "shadow", group: "Lineage" },
  { label: "Transformation", sublabel: "The shift this lineage is calling for", category: "transformation", group: "The Path Forward" },
  { label: "Potential Archetype", sublabel: "Who you can become through integration", category: "archetype", group: "The Path Forward" },
];

const CARD_POOL: Record<"shadow" | "archetype" | "transformation", TarotCard[]> = {
  shadow: shadowCards,
  archetype: archetypeCards,
  transformation: transformationCards,
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildSynthesis(positions: PositionDef[], placed: (PlacedCard | null)[]): string {
  const get = (i: number) => placed[i];
  const current = get(0);
  const momShadow = get(1);
  const dadShadow = get(2);
  const transform = get(7);
  const potential = get(8);
  if (!current || !momShadow || !dadShadow || !transform || !potential) return "";
  return `This Full Transformation reading reveals the shadow inheritance carried through your family system and the path toward conscious integration.\n\nYou are currently showing up in the world as ${current.card.name} — and specifically, in the shadow expression of this archetype: ${current.card.reversed} This shadow pattern is the entry point into everything that follows. The energy of this archetype has been shaped significantly by what you absorbed from your parents.\n\nFrom your mother came the shadow of ${momShadow.card.name}, while from your father came the energy of ${dadShadow.card.name}. These are the patterns that feel most familiar, most unconscious — the ones that have been with you so long they feel like "just how things are."\n\nDipping deeper into the lineage, we see where these patterns originated and how they were passed down through the generations. Each generation has carried what it could not yet see.\n\nThe transformation being called for is ${transform.card.name}: ${transform.isReversed ? transform.card.reversed : transform.card.upright} This is not a small shift — it is the fundamental reorientation that this entire lineage has been moving toward.\n\nThe card of your Potential Archetype, ${potential.card.name}, offers a glimpse of who you can become when these shadows are met with awareness and compassion rather than judgment. ${potential.card.upright}\n\nThe lineage does not end with what was inherited. It continues through what you choose to become conscious of.`;
}

const CATEGORY_COLORS: Record<string, string> = {
  shadow: "#8B6BE8",
  archetype: "#4ECDC4",
  transformation: "#F7B731",
};

export default function Transformation() {
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [mode, setMode] = useState<"draw" | "choose">("draw");
  const [placed, setPlaced] = useState<(PlacedCard | null)[]>(Array(9).fill(null));
  const [synthesis, setSynthesis] = useState<string | null>(null);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerPositionIdx, setPickerPositionIdx] = useState<number | null>(null);
  const [pickerSearch, setPickerSearch] = useState("");

  const [detailCard, setDetailCard] = useState<{ placed: PlacedCard; posLabel: string } | null>(null);
  const [readingOpen, setReadingOpen] = useState(false);

  const allPlaced = placed.every((p) => p !== null);

  const drawAllCards = () => {
    const shuffledArchetypes = shuffle(archetypeCards);
    const shuffledShadows = shuffle(shadowCards);
    const shuffledTransformations = shuffle(transformationCards);
    let ai = 0, si = 0, ti = 0;
    const result = POSITIONS.map((pos) => {
      let card: TarotCard;
      if (pos.category === "archetype") card = shuffledArchetypes[ai++];
      else if (pos.category === "shadow") card = shuffledShadows[si++];
      else card = shuffledTransformations[ti++];
      return { card, isReversed: Math.random() < 0.3 };
    });
    setPlaced(result);
    setSynthesis(null);
    setExpandedGroups({});
  };

  const resetAll = () => {
    setPlaced(Array(9).fill(null));
    setSynthesis(null);
    setExpandedGroups({});
  };

  const openPicker = (idx: number) => {
    setPickerPositionIdx(idx);
    setPickerSearch("");
    setPickerOpen(true);
  };

  const selectCard = (card: TarotCard) => {
    if (pickerPositionIdx === null) return;
    const newPlaced = [...placed];
    newPlaced[pickerPositionIdx] = { card, isReversed: false };
    setPlaced(newPlaced);
    setPickerOpen(false);
    setPickerPositionIdx(null);
  };

  const toggleReversed = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const newPlaced = [...placed];
    if (newPlaced[idx]) {
      newPlaced[idx] = { ...newPlaced[idx]!, isReversed: !newPlaced[idx]!.isReversed };
      setPlaced(newPlaced);
    }
  };

  const generateSynthesis = () => {
    const text = buildSynthesis(POSITIONS, placed);
    setSynthesis(text);
    setReadingOpen(true);
  };

  const downloadPDF = () => {
    if (!allPlaced) return;
    const cards: CardReading[] = POSITIONS.map((pos, i) => ({
      position: pos.label,
      card: placed[i]!.card,
      isReversed: placed[i]!.isReversed,
      narrative: (pos.label === "Potential Archetype")
        ? placed[i]!.card.upright
        : (placed[i]!.isReversed ? placed[i]!.card.reversed : placed[i]!.card.upright),
    }));
    const reading: FullReading = {
      opening: "This reading maps the shadow patterns inherited through the family system and the path to integration.",
      cards,
      synthesis: synthesis || buildSynthesis(POSITIONS, placed),
    };
    const html = generateClientReportHTML(reading, clientName || "Client", clientEmail || "");
    openReportForPrint(html);
  };

  const toggleGroup = (group: string) => {
    setExpandedGroups((prev) => ({ ...prev, [group]: !prev[group] }));
  };

  const groups = [...new Set(POSITIONS.map((p) => p.group))];

  const pickerPool =
    pickerPositionIdx !== null
      ? CARD_POOL[POSITIONS[pickerPositionIdx].category].filter((c) => {
          const search = pickerSearch.toLowerCase();
          return (
            c.name.toLowerCase().includes(search) ||
            c.keywords.some((k) => k.toLowerCase().includes(search))
          );
        })
      : [];

  const alreadySelectedIds = placed.map((p) => p?.card.id);

  const filledCount = placed.filter(Boolean).length;

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2 flex-wrap">
          <h1 className="text-3xl font-serif font-bold text-primary">Full Transformation Reading</h1>
          <Badge variant="outline" className="border-primary/40 text-primary font-serif">9 Cards</Badge>
        </div>
        <p className="text-muted-foreground max-w-2xl">
          A deep family-system reading using the Archetype &amp; Shadow Oracle. Maps shadow patterns inherited across three generations and the path toward conscious integration.
        </p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="client-name">Client Name</Label>
            <Input
              id="client-name"
              placeholder="Enter client name"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="client-email">Client Email (optional)</Label>
            <Input
              id="client-email"
              type="email"
              placeholder="client@example.com"
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-muted-foreground font-medium">Mode:</span>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={mode === "draw" ? "default" : "outline"}
              onClick={() => { setMode("draw"); resetAll(); }}
              className="rounded-full gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Random Draw
            </Button>
            <Button
              size="sm"
              variant={mode === "choose" ? "default" : "outline"}
              onClick={() => { setMode("choose"); resetAll(); }}
              className="rounded-full gap-1.5"
            >
              <Search className="w-3.5 h-3.5" /> Choose Cards
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {mode === "draw" ? (
            <Button onClick={drawAllCards} className="gap-2">
              <RefreshCw className="w-4 h-4" />
              {filledCount > 0 ? "Redraw All 9 Cards" : "Draw 9 Cards"}
            </Button>
          ) : (
            filledCount > 0 && (
              <Button variant="outline" onClick={resetAll} className="gap-2 text-muted-foreground">
                <RefreshCw className="w-4 h-4" /> Reset All
              </Button>
            )
          )}
          {allPlaced && (
            <>
              <Button
                variant="outline"
                onClick={generateSynthesis}
                className="gap-2 border-primary/40 text-primary hover:bg-primary/10"
              >
                <Sparkles className="w-4 h-4" />
                {synthesis ? "View Full Reading" : "Generate Full Reading"}
              </Button>
              <Button variant="outline" onClick={downloadPDF} className="gap-2">
                <Download className="w-4 h-4" /> Download PDF
              </Button>
            </>
          )}
        </div>

        {mode === "choose" && filledCount < 9 && (
          <p className="text-sm text-muted-foreground">
            {filledCount === 0 ? "Click any card slot below to choose a card for that position." : `${filledCount} of 9 positions filled. Click the remaining slots to complete the reading.`}
          </p>
        )}
      </div>

      <div className="space-y-4">
        {groups.map((group) => {
          const groupPositions = POSITIONS.map((p, i) => ({ ...p, idx: i })).filter((p) => p.group === group);
          const isExpanded = expandedGroups[group] !== false;
          const groupFilled = groupPositions.every((p) => placed[p.idx]);

          return (
            <div key={group} className="bg-card border border-border rounded-xl overflow-hidden">
              <button
                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-secondary/30 transition-colors"
                onClick={() => toggleGroup(group)}
              >
                <div className="flex items-center gap-3">
                  <div>
                    <h3 className="font-serif font-bold text-foreground">{group}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {groupPositions.map((p) =>
                        placed[p.idx] ? placed[p.idx]!.card.name : p.label
                      ).join(" · ")}
                    </p>
                  </div>
                  {groupFilled && (
                    <span className="text-xs text-primary bg-primary/10 rounded-full px-2 py-0.5">Complete</span>
                  )}
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                )}
              </button>

              {isExpanded && (
                <div className="px-6 pb-6 border-t border-border pt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {groupPositions.map((pos) => {
                    const p = placed[pos.idx];
                    return (
                      <div key={pos.idx} className="flex flex-col items-center gap-2">
                        <div className="text-center">
                          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{pos.label}</p>
                          <p className="text-xs text-muted-foreground/60 mt-0.5 max-w-[160px]">{pos.sublabel}</p>
                          <span
                            className="inline-block mt-1 text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: CATEGORY_COLORS[pos.category] + "22", color: CATEGORY_COLORS[pos.category] }}
                          >
                            {pos.category}
                          </span>
                        </div>

                        {p ? (
                          <div className="flex flex-col items-center gap-1.5 w-full">
                            <div
                              onClick={() => setDetailCard({ placed: p, posLabel: pos.label })}
                              className="bg-background border border-border rounded-xl p-3 cursor-pointer hover:border-primary transition-all flex flex-col items-center justify-center text-center aspect-[2/3] w-full max-w-[150px] relative overflow-hidden group shadow"
                              style={{ transform: p.isReversed ? "rotate(180deg)" : "none" }}
                            >
                              <div
                                className="absolute inset-x-0 top-0 h-1"
                                style={{ backgroundColor: categoryInfo[p.card.category].color }}
                              />
                              <div
                                className="font-serif text-2xl font-bold text-muted-foreground/20 mb-2"
                                style={{ transform: p.isReversed ? "rotate(180deg)" : "none" }}
                              >
                                {p.card.number}
                              </div>
                              <h4
                                className="font-serif font-bold text-foreground group-hover:text-primary transition-colors text-sm leading-tight"
                                style={{ transform: p.isReversed ? "rotate(180deg)" : "none" }}
                              >
                                {p.card.name}
                              </h4>
                            </div>
                            <div className="flex gap-1.5 flex-wrap justify-center">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={(e) => toggleReversed(pos.idx, e)}
                                className={`h-7 text-xs gap-1 rounded-full px-2 ${p.isReversed ? "text-destructive bg-destructive/10" : "text-muted-foreground"}`}
                              >
                                <RotateCcw className="w-3 h-3" />
                                {p.isReversed ? "Reversed" : "Upright"}
                              </Button>
                              {mode === "choose" && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => openPicker(pos.idx)}
                                  className="h-7 text-xs text-muted-foreground hover:text-primary rounded-full px-2"
                                >
                                  Change
                                </Button>
                              )}
                            </div>
                          </div>
                        ) : (
                          <button
                            onClick={() => mode === "choose" && openPicker(pos.idx)}
                            className={`aspect-[2/3] w-full max-w-[150px] rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-all ${
                              mode === "choose"
                                ? "border-border hover:border-primary cursor-pointer hover:bg-primary/5"
                                : "border-border/40 cursor-default"
                            }`}
                          >
                            {mode === "choose" ? (
                              <>
                                <Search className="w-5 h-5 text-muted-foreground/50" />
                                <span className="text-xs text-muted-foreground/60">Select Card</span>
                              </>
                            ) : (
                              <span className="text-xs text-muted-foreground/40">Empty</span>
                            )}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {synthesis && (
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 space-y-4 animate-in fade-in duration-500">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h3 className="font-serif text-xl font-bold text-primary flex items-center gap-2">
              <Sparkles className="w-5 h-5" /> Reading Synthesis
            </h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setReadingOpen(true)}
              className="gap-1.5 border-primary/40 text-primary"
            >
              <Eye className="w-4 h-4" /> View Full Reading
            </Button>
          </div>
          <div className="space-y-3">
            {synthesis.split("\n\n").map((para, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed text-sm">{para}</p>
            ))}
          </div>
        </div>
      )}

      {/* ─── Card Detail Modal ─── */}
      <Dialog open={!!detailCard} onOpenChange={(o) => !o && setDetailCard(null)}>
        {detailCard && (
          <DialogContent className="max-w-lg bg-card border-border text-card-foreground max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                {detailCard.posLabel === "Potential Archetype" ? (
                  <Badge variant="outline" style={{ color: "#2d9e8e", borderColor: "#2d9e8e" }}>
                    Potential Archetype
                  </Badge>
                ) : (
                  <Badge
                    variant="outline"
                    style={{
                      color: categoryInfo[detailCard.placed.card.category].color,
                      borderColor: categoryInfo[detailCard.placed.card.category].color,
                    }}
                  >
                    {categoryInfo[detailCard.placed.card.category].label}
                  </Badge>
                )}
                <span className="text-xs text-muted-foreground uppercase tracking-widest">{detailCard.posLabel}</span>
              </div>
              <DialogTitle className="text-2xl font-serif font-bold text-primary">
                {detailCard.placed.card.name}{" "}
                {detailCard.placed.isReversed && (
                  detailCard.posLabel === "Potential Archetype"
                    ? <span className="text-lg font-normal" style={{ color: "#c9a84c" }}>(Emerging)</span>
                    : <span className="text-lg font-normal text-destructive">(Reversed)</span>
                )}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div className="flex flex-wrap gap-2">
                {detailCard.placed.card.keywords.map((kw) => (
                  <Badge
                    key={kw}
                    variant="secondary"
                    style={detailCard.posLabel === "Potential Archetype"
                      ? { backgroundColor: "#e8f4f0", color: "#2d7a63" }
                      : {}}
                  >{kw}</Badge>
                ))}
              </div>
              {detailCard.posLabel === "Potential Archetype" && detailCard.placed.isReversed && (
                <p className="text-xs italic px-1" style={{ color: "#8a7040" }}>
                  This card appeared reversed — which means the full expression of this archetype is still emerging in you. The meaning below is always your aspiration and growing edge.
                </p>
              )}
              {detailCard.posLabel === "Current Archetype" && (
                <p className="text-xs italic px-1" style={{ color: "#6a4a8a" }}>
                  This card reveals your current role in its shadow expression — the pattern most active beneath the surface. The upright potential follows below as what is available when this shadow becomes conscious.
                </p>
              )}
              {detailCard.posLabel === "Current Archetype" ? (
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "#8B6BE8" }}>Shadow Expression — Current Pattern</p>
                    <div className="p-4 rounded-lg border" style={{ borderColor: "#8B6BE8", backgroundColor: "#f5f2fc" }}>
                      <p className="text-sm" style={{ color: "#4a3060" }}>{detailCard.placed.card.reversed}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "#4ECDC4" }}>Archetype Potential — Moving Toward</p>
                    <div className="p-4 rounded-lg border border-emerald-300/50 bg-emerald-50/30 dark:bg-emerald-950/20">
                      <p className="text-sm text-muted-foreground">{detailCard.placed.card.upright}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className={`p-4 rounded-lg border ${detailCard.posLabel === "Potential Archetype" ? "border-emerald-300/50 bg-emerald-50/30 dark:bg-emerald-950/20" : detailCard.placed.isReversed ? "border-destructive/30 bg-destructive/10" : "border-primary/30 bg-primary/5"}`}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    {detailCard.posLabel === "Potential Archetype" ? "Your Potential Expression" : detailCard.placed.isReversed ? "Reversed Meaning" : "Upright Meaning"}
                  </p>
                  <p className="text-sm text-foreground/90">
                    {detailCard.posLabel === "Potential Archetype" ? detailCard.placed.card.upright : detailCard.placed.isReversed ? detailCard.placed.card.reversed : detailCard.placed.card.upright}
                  </p>
                </div>
              )}
              <div className="bg-background/50 p-4 rounded-lg border border-border/50">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Description</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{detailCard.placed.card.description}</p>
              </div>
              <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">Transformational Advice</p>
                <p className="text-sm italic text-foreground/90">{detailCard.placed.card.advice}</p>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>

      {/* ─── Card Picker Modal ─── */}
      <Dialog open={pickerOpen} onOpenChange={(o) => !o && setPickerOpen(false)}>
        {pickerPositionIdx !== null && (
          <DialogContent className="max-w-2xl bg-card border-border text-card-foreground max-h-[85vh] flex flex-col">
            <DialogHeader>
              <DialogTitle className="font-serif text-primary">
                Select card for: {POSITIONS[pickerPositionIdx].label}
              </DialogTitle>
              <p className="text-xs text-muted-foreground capitalize">
                Showing {POSITIONS[pickerPositionIdx].category} cards
              </p>
            </DialogHeader>
            <div className="mt-3 mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or keyword..."
                  value={pickerSearch}
                  onChange={(e) => setPickerSearch(e.target.value)}
                  className="pl-9"
                  autoFocus
                />
              </div>
            </div>
            <div className="overflow-y-auto flex-1 grid grid-cols-2 sm:grid-cols-3 gap-3 pr-1">
              {pickerPool.map((card) => {
                const isAlreadyUsed = alreadySelectedIds.includes(card.id) && placed[pickerPositionIdx]?.card.id !== card.id;
                return (
                  <button
                    key={card.id}
                    disabled={isAlreadyUsed}
                    onClick={() => selectCard(card)}
                    className={`text-left p-3 rounded-xl border transition-all ${
                      isAlreadyUsed
                        ? "border-border/30 opacity-40 cursor-not-allowed"
                        : "border-border hover:border-primary hover:bg-primary/5 cursor-pointer"
                    }`}
                  >
                    <div
                      className="w-full h-0.5 rounded mb-2"
                      style={{ backgroundColor: CATEGORY_COLORS[POSITIONS[pickerPositionIdx].category] }}
                    />
                    <p className="font-serif font-bold text-foreground text-sm leading-tight">{card.name}</p>
                    <p className="text-xs text-muted-foreground mt-1 leading-snug">{card.keywords.slice(0, 2).join(" · ")}</p>
                    {isAlreadyUsed && (
                      <span className="text-xs text-muted-foreground/60 mt-1 block">Already used</span>
                    )}
                  </button>
                );
              })}
              {pickerPool.length === 0 && (
                <div className="col-span-3 text-center py-8 text-muted-foreground text-sm">No cards match your search.</div>
              )}
            </div>
          </DialogContent>
        )}
      </Dialog>

      {/* ─── Full Reading Modal ─── */}
      <Dialog open={readingOpen} onOpenChange={setReadingOpen}>
        <DialogContent className="max-w-2xl bg-card border-border text-card-foreground max-h-[90vh] flex flex-col">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-5 h-5 text-primary" />
              <DialogTitle className="font-serif text-primary text-xl">Full Transformation Reading</DialogTitle>
            </div>
            {clientName && (
              <p className="text-sm text-muted-foreground">Prepared for {clientName}</p>
            )}
          </DialogHeader>

          <div className="overflow-y-auto flex-1 space-y-6 pr-2 mt-2">
            {POSITIONS.map((pos, i) => {
              const p = placed[i];
              if (!p) return null;
              const isPotential = pos.label === "Potential Archetype";
              const isCurrent = pos.label === "Current Archetype";
              const borderColor = isPotential ? "#2d9e8e" : isCurrent ? "#8B6BE8" : CATEGORY_COLORS[pos.category];
              const meaning = isPotential ? p.card.upright : (p.isReversed ? p.card.reversed : p.card.upright);
              return (
                <div key={i} className="border-l-4 pl-4 space-y-2" style={{ borderColor }}>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest" style={{ color: borderColor }}>{pos.label}</p>
                    <h4 className="font-serif text-lg font-bold text-foreground">
                      {p.card.name}{" "}
                      {p.isReversed && (
                        isPotential
                          ? <span className="text-sm font-normal" style={{ color: "#c9a84c" }}>(Emerging)</span>
                          : <span className="text-destructive text-sm font-normal">(Reversed)</span>
                      )}
                    </h4>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {p.card.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="text-xs px-2 py-0.5 rounded-full"
                          style={isPotential
                            ? { backgroundColor: "#e8f4f0", color: "#2d7a63" }
                            : { backgroundColor: "hsl(var(--secondary))", color: "hsl(var(--secondary-foreground))" }
                          }
                        >{kw}</span>
                      ))}
                    </div>
                    {isPotential && p.isReversed && (
                      <p className="text-xs mt-2 italic" style={{ color: "#8a7040" }}>
                        This card appeared reversed — the full expression of this archetype is still emerging in you. Read the meaning below as your aspiration and growing edge.
                      </p>
                    )}
                    {isCurrent && (
                      <p className="text-xs mt-2 italic" style={{ color: "#6a4a8a" }}>
                        This card reveals your current role in its shadow expression — the pattern most active beneath the surface. The upright potential follows below.
                      </p>
                    )}
                  </div>
                  {isCurrent ? (
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "#8B6BE8" }}>Shadow Expression — Current Pattern</p>
                        <div className="rounded-lg p-3 border" style={{ borderColor: "#8B6BE8", backgroundColor: "#f5f2fc" }}>
                          <p className="text-sm leading-relaxed" style={{ color: "#4a3060" }}>{p.card.reversed}</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "#4ECDC4" }}>Archetype Potential — Moving Toward</p>
                        <div className="rounded-lg p-3 border border-emerald-300/50 bg-emerald-50/30 dark:bg-emerald-950/20">
                          <p className="text-sm text-muted-foreground leading-relaxed">{p.card.upright}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground leading-relaxed">{meaning}</p>
                  )}
                  <div className="bg-background/40 rounded-lg p-3 border border-border/40">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">Advice</p>
                    <p className="text-xs italic text-muted-foreground">{p.card.advice}</p>
                  </div>
                </div>
              );
            })}

            {synthesis && (
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-5 space-y-3">
                <h3 className="font-serif font-bold text-primary">Reading Synthesis</h3>
                {synthesis.split("\n\n").map((para, i) => (
                  <p key={i} className="text-sm text-muted-foreground leading-relaxed">{para}</p>
                ))}
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <Button onClick={downloadPDF} className="gap-2 flex-1">
                <Download className="w-4 h-4" /> Download PDF Report
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
