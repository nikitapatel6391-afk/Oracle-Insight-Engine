import { useState } from "react";
import { BookOpen, Download, RefreshCw } from "lucide-react";
import { CLASSIC_CARDS, ClassicCard, SUIT_LABELS } from "@/data/tarotClassicCards";
import {
  SPREADS,
  SpreadType,
  DrawnClassicCard,
  generateTarotReading,
  generateTarotClientReportHTML,
  openTarotReportForPrint,
  SUIT_COLORS,
} from "@/utils/tarotReadingGenerator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Tarot() {
  const [spreadType, setSpreadType] = useState<SpreadType>("past-present-future");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [drawnCards, setDrawnCards] = useState<DrawnClassicCard[] | null>(null);
  const [narrative, setNarrative] = useState<string | null>(null);
  const [viewCard, setViewCard] = useState<{ drawn: DrawnClassicCard; positionLabel: string } | null>(null);
  const [filterSuit, setFilterSuit] = useState<string>("all");
  const [searchCard, setSearchCard] = useState("");
  const [showLibrary, setShowLibrary] = useState(false);
  const [libraryCard, setLibraryCard] = useState<ClassicCard | null>(null);

  const drawCards = () => {
    const positions = SPREADS[spreadType].positions;
    const deck = shuffle(CLASSIC_CARDS);
    const drawn = positions.map((_, i) => ({
      card: deck[i],
      reversed: Math.random() < 0.3,
    }));
    setDrawnCards(drawn);
    setNarrative(null);
  };

  const generateNarrative = () => {
    if (!drawnCards) return;
    const text = generateTarotReading(spreadType, drawnCards);
    setNarrative(text);
  };

  const downloadPDF = () => {
    if (!drawnCards || !narrative) return;
    const html = generateTarotClientReportHTML(
      spreadType,
      drawnCards,
      narrative,
      clientName || "Client",
      clientEmail || ""
    );
    openTarotReportForPrint(html);
  };

  const spread = SPREADS[spreadType];
  const positions = spread.positions;

  const filteredLibraryCards = CLASSIC_CARDS.filter((c) => {
    const matchesSuit = filterSuit === "all" || c.suit === filterSuit;
    const matchesSearch =
      c.name.toLowerCase().includes(searchCard.toLowerCase()) ||
      c.keywords.some((k) => k.toLowerCase().includes(searchCard.toLowerCase()));
    return matchesSuit && matchesSearch;
  });

  const suits = ["all", "major", "wands", "cups", "swords", "pentacles"] as const;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-primary mb-2">Classic Tarot Reading</h1>
        <p className="text-muted-foreground">78-card Rider-Waite deck with narrative readings and PDF client reports.</p>
      </div>

      <div className="flex gap-3 border-b border-border pb-4">
        <Button
          data-testid="tab-reading"
          variant={!showLibrary ? "default" : "ghost"}
          onClick={() => setShowLibrary(false)}
          className="gap-2"
        >
          <RefreshCw className="w-4 h-4" /> Reading
        </Button>
        <Button
          data-testid="tab-library"
          variant={showLibrary ? "default" : "ghost"}
          onClick={() => setShowLibrary(true)}
          className="gap-2"
        >
          <BookOpen className="w-4 h-4" /> Card Library
        </Button>
      </div>

      {!showLibrary ? (
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-xl p-6 space-y-4">
            <h2 className="font-serif font-semibold text-foreground">Session Setup</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="tarot-client-name">Client Name</Label>
                <Input
                  id="tarot-client-name"
                  data-testid="input-tarot-client-name"
                  placeholder="Enter client name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tarot-client-email">Client Email (optional)</Label>
                <Input
                  id="tarot-client-email"
                  data-testid="input-tarot-client-email"
                  type="email"
                  placeholder="client@example.com"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Spread Type</Label>
              <Select value={spreadType} onValueChange={(v) => { setSpreadType(v as SpreadType); setDrawnCards(null); setNarrative(null); }}>
                <SelectTrigger data-testid="select-tarot-spread" className="w-full sm:w-72">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(SPREADS) as SpreadType[]).map((key) => (
                    <SelectItem key={key} value={key}>
                      {SPREADS[key].name} ({SPREADS[key].positions.length} card{SPREADS[key].positions.length > 1 ? "s" : ""})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">{spread.description}</p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button data-testid="btn-draw-tarot" onClick={drawCards} className="gap-2">
                <RefreshCw className="w-4 h-4" />
                {drawnCards ? "Redraw Cards" : "Draw Cards"}
              </Button>
              {drawnCards && !narrative && (
                <Button
                  data-testid="btn-generate-tarot-narrative"
                  variant="outline"
                  onClick={generateNarrative}
                  className="gap-2 border-primary/40 text-primary hover:bg-primary/10"
                >
                  <BookOpen className="w-4 h-4" /> Generate Narrative
                </Button>
              )}
              {narrative && (
                <Button
                  data-testid="btn-download-tarot-pdf"
                  variant="outline"
                  onClick={downloadPDF}
                  className="gap-2"
                >
                  <Download className="w-4 h-4" /> Download PDF Report
                </Button>
              )}
            </div>
          </div>

          {drawnCards && (
            <div className="space-y-6 animate-in fade-in duration-700">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {drawnCards.map((d, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="text-center mb-3 w-full">
                      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                        {positions[i].groupLabel && <span className="text-primary/60">{positions[i].groupLabel} · </span>}
                        {positions[i].label}
                      </p>
                      <p className="text-xs text-muted-foreground/60 mt-0.5">{positions[i].description}</p>
                    </div>
                    <div
                      data-testid={`tarot-card-${i}`}
                      onClick={() => setViewCard({ drawn: d, positionLabel: positions[i].label })}
                      className="bg-card border border-border rounded-xl p-4 cursor-pointer hover:border-primary transition-all flex flex-col items-center justify-center text-center aspect-[2/3] w-full max-w-[180px] relative overflow-hidden group shadow-md"
                      style={{ transform: d.reversed ? "rotate(180deg)" : "none" }}
                    >
                      <div
                        className="absolute inset-x-0 top-0 h-1"
                        style={{ backgroundColor: SUIT_COLORS[d.card.suit] }}
                      />
                      <div
                        className="text-xs uppercase tracking-widest text-muted-foreground/40 mb-2 font-semibold"
                        style={{ transform: d.reversed ? "rotate(180deg)" : "none" }}
                      >
                        {d.card.suit === "major" ? "Major" : SUIT_LABELS[d.card.suit]}
                      </div>
                      <h3
                        className="font-serif font-bold text-foreground group-hover:text-primary transition-colors text-sm"
                        style={{ transform: d.reversed ? "rotate(180deg)" : "none" }}
                      >
                        {d.card.name}
                      </h3>
                      <div
                        className="text-xs text-muted-foreground/50 mt-2"
                        style={{ transform: d.reversed ? "rotate(180deg)" : "none" }}
                      >
                        {d.card.number}
                      </div>
                    </div>
                    {d.reversed && (
                      <span className="text-xs text-destructive mt-2 font-medium uppercase tracking-wider">Reversed</span>
                    )}
                  </div>
                ))}
              </div>

              {narrative && (
                <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 space-y-3 animate-in fade-in duration-500">
                  <h3 className="font-serif text-xl font-bold text-primary">Reading Narrative</h3>
                  <div className="space-y-3">
                    {narrative.split("\n").filter((l) => l.trim()).map((para, i) =>
                      para.startsWith("──") ? (
                        <div key={i} className="border-t border-primary/20 pt-3 mt-3">
                          <p className="text-xs font-bold uppercase tracking-widest text-primary">
                            {para.replace(/─/g, "").trim()}
                          </p>
                        </div>
                      ) : (
                        <p key={i} className="text-muted-foreground leading-relaxed" data-testid={`tarot-narrative-${i}`}>
                          {para}
                        </p>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <Input
              data-testid="search-tarot-library"
              placeholder="Search by name or keyword..."
              value={searchCard}
              onChange={(e) => setSearchCard(e.target.value)}
              className="flex-1"
            />
            <div className="flex gap-2 flex-wrap">
              {suits.map((suit) => (
                <Button
                  key={suit}
                  data-testid={`filter-suit-${suit}`}
                  size="sm"
                  variant={filterSuit === suit ? "default" : "outline"}
                  onClick={() => setFilterSuit(suit)}
                  className="rounded-full"
                  style={
                    filterSuit === suit && suit !== "all"
                      ? { backgroundColor: SUIT_COLORS[suit as keyof typeof SUIT_COLORS] }
                      : suit !== "all"
                      ? { borderColor: SUIT_COLORS[suit as keyof typeof SUIT_COLORS], color: SUIT_COLORS[suit as keyof typeof SUIT_COLORS] }
                      : {}
                  }
                >
                  {suit === "all" ? "All" : SUIT_LABELS[suit as keyof typeof SUIT_LABELS]}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
            {filteredLibraryCards.map((card) => (
              <div
                key={card.id}
                data-testid={`tarot-library-card-${card.id}`}
                onClick={() => setLibraryCard(card)}
                className="bg-card border border-border rounded-lg p-3 cursor-pointer hover:border-primary transition-colors flex flex-col items-center text-center gap-2 relative overflow-hidden group"
              >
                <div
                  className="absolute inset-x-0 top-0 h-0.5"
                  style={{ backgroundColor: SUIT_COLORS[card.suit] }}
                />
                <span className="text-xs text-muted-foreground/50 font-mono">{card.number}</span>
                <p className="font-serif font-bold text-foreground text-xs group-hover:text-primary transition-colors leading-tight">
                  {card.name}
                </p>
                <p className="text-xs text-muted-foreground/60 uppercase tracking-wider" style={{ fontSize: "9px" }}>
                  {card.suit === "major" ? "Major Arcana" : SUIT_LABELS[card.suit]}
                </p>
              </div>
            ))}
          </div>

          {filteredLibraryCards.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">No cards found.</div>
          )}
        </div>
      )}

      <Dialog open={!!viewCard} onOpenChange={(o) => !o && setViewCard(null)}>
        {viewCard && (
          <DialogContent className="max-w-lg bg-card border-border text-card-foreground max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <div className="flex items-center gap-2 mb-2">
                <Badge
                  variant="outline"
                  style={{
                    color: SUIT_COLORS[viewCard.drawn.card.suit],
                    borderColor: SUIT_COLORS[viewCard.drawn.card.suit],
                  }}
                >
                  {viewCard.drawn.card.suit === "major" ? "Major Arcana" : SUIT_LABELS[viewCard.drawn.card.suit]}
                </Badge>
                <span className="text-xs text-muted-foreground uppercase tracking-widest">{viewCard.positionLabel}</span>
              </div>
              <DialogTitle className="text-2xl font-serif font-bold text-primary">
                {viewCard.drawn.card.name} {viewCard.drawn.reversed ? "(Reversed)" : ""}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div className="flex flex-wrap gap-2">
                {viewCard.drawn.card.keywords.map((kw) => (
                  <Badge key={kw} variant="secondary">{kw}</Badge>
                ))}
              </div>
              <div className="bg-background/50 p-4 rounded-lg border border-border/50">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Card Imagery</p>
                <p className="text-sm text-muted-foreground/80 italic">{viewCard.drawn.card.imagery}</p>
              </div>
              <div className={`p-4 rounded-lg border ${viewCard.drawn.reversed ? "border-destructive/30 bg-destructive/10" : "border-primary/30 bg-primary/5"}`}>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  {viewCard.drawn.reversed ? "Reversed Meaning" : "Upright Meaning"}
                </p>
                <p className="text-sm text-foreground/90">
                  {viewCard.drawn.reversed ? viewCard.drawn.card.reversed : viewCard.drawn.card.upright}
                </p>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>

      <Dialog open={!!libraryCard} onOpenChange={(o) => !o && setLibraryCard(null)}>
        {libraryCard && (
          <DialogContent className="max-w-lg bg-card border-border text-card-foreground max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <div className="flex items-center gap-2 mb-2">
                <Badge
                  variant="outline"
                  style={{
                    color: SUIT_COLORS[libraryCard.suit],
                    borderColor: SUIT_COLORS[libraryCard.suit],
                  }}
                >
                  {libraryCard.suit === "major" ? "Major Arcana" : SUIT_LABELS[libraryCard.suit]}
                </Badge>
                <span className="text-xs text-muted-foreground font-mono">{libraryCard.number}</span>
              </div>
              <DialogTitle className="text-2xl font-serif font-bold text-primary">{libraryCard.name}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div className="flex flex-wrap gap-2">
                {libraryCard.keywords.map((kw) => (
                  <Badge key={kw} variant="secondary">{kw}</Badge>
                ))}
              </div>
              <div className="bg-background/50 p-4 rounded-lg border border-border/50">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Card Imagery</p>
                <p className="text-sm text-muted-foreground/80 italic">{libraryCard.imagery}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">Upright</p>
                  <p className="text-sm text-foreground/90">{libraryCard.upright}</p>
                </div>
                <div className="bg-destructive/5 border border-destructive/20 p-4 rounded-lg">
                  <p className="text-xs font-semibold uppercase tracking-wider text-destructive mb-2">Reversed</p>
                  <p className="text-sm text-foreground/90">{libraryCard.reversed}</p>
                </div>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
