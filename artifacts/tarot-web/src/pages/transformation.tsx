import { useState } from "react";
import { Sparkles, Download, RefreshCw, ChevronDown, ChevronUp } from "lucide-react";
import { shadowCards, archetypeCards, transformationCards, TarotCard, categoryInfo } from "@/data/cards";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { generateClientReportHTML, openReportForPrint, FullReading, CardReading } from "@/utils/reportGenerator";

interface DrawnPosition {
  label: string;
  sublabel: string;
  category: "shadow" | "archetype" | "transformation";
  card: TarotCard;
  isReversed: boolean;
  group: string;
}

const POSITIONS = [
  { label: "Current Archetype", sublabel: "Who you are showing up as right now", category: "archetype" as const, group: "You" },
  { label: "Shadow from Mother", sublabel: "The pattern absorbed most directly from your mother", category: "shadow" as const, group: "Primary Shadows" },
  { label: "Shadow from Father", sublabel: "The pattern absorbed most directly from your father", category: "shadow" as const, group: "Primary Shadows" },
  { label: "Mother's Mother", sublabel: "The shadow her mother carried", category: "shadow" as const, group: "Lineage" },
  { label: "Mother's Father", sublabel: "The shadow her father carried", category: "shadow" as const, group: "Lineage" },
  { label: "Father's Mother", sublabel: "The shadow his mother carried", category: "shadow" as const, group: "Lineage" },
  { label: "Father's Father", sublabel: "The shadow his father carried", category: "shadow" as const, group: "Lineage" },
  { label: "Transformation", sublabel: "The shift this lineage is calling for", category: "transformation" as const, group: "The Path Forward" },
  { label: "Potential Archetype", sublabel: "Who you can become through integration", category: "archetype" as const, group: "The Path Forward" },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildSynthesis(positions: DrawnPosition[]): string {
  const [current, momShadow, dadShadow, , , , , transform, potential] = positions;
  return `This Full Transformation reading reveals the shadow inheritance carried through your family system and the path toward conscious integration.\n\nYou are currently showing up in the world as ${current.card.name} — ${current.isReversed ? current.card.reversed : current.card.upright} The energy of this archetype has been shaped significantly by what you absorbed from your parents.\n\nFrom your mother came the shadow of ${momShadow.card.name}, while from your father came the energy of ${dadShadow.card.name}. These are the patterns that feel most familiar, most unconscious — the ones that have been with you so long they feel like "just how things are."\n\nDipping deeper into the lineage, we see where these patterns originated and how they were passed down through the generations. Each generation has carried what it could not yet see.\n\nThe transformation being called for is ${transform.card.name}: ${transform.isReversed ? transform.card.reversed : transform.card.upright} This is not a small shift — it is the fundamental reorientation that this entire lineage has been moving toward.\n\nThe card of your Potential Archetype, ${potential.card.name}, offers a glimpse of who you can become when these shadows are met with awareness and compassion rather than judgment. ${potential.isReversed ? potential.card.reversed : potential.card.upright}\n\nThe lineage does not end with what was inherited. It continues through what you choose to become conscious of.`;
}

export default function Transformation() {
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [drawn, setDrawn] = useState<DrawnPosition[] | null>(null);
  const [synthesis, setSynthesis] = useState<string | null>(null);
  const [viewCard, setViewCard] = useState<DrawnPosition | null>(null);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  const drawAllCards = () => {
    const shuffledArchetypes = shuffle(archetypeCards);
    const shuffledShadows = shuffle(shadowCards);
    const shuffledTransformations = shuffle(transformationCards);

    let archetypeIdx = 0;
    let shadowIdx = 0;
    let transformIdx = 0;

    const result: DrawnPosition[] = POSITIONS.map((pos) => {
      let card: TarotCard;
      if (pos.category === "archetype") {
        card = shuffledArchetypes[archetypeIdx++];
      } else if (pos.category === "shadow") {
        card = shuffledShadows[shadowIdx++];
      } else {
        card = shuffledTransformations[transformIdx++];
      }
      return {
        ...pos,
        card,
        isReversed: Math.random() < 0.3,
      };
    });

    setDrawn(result);
    setSynthesis(null);
    setExpandedGroups({});
  };

  const generateSynthesis = () => {
    if (!drawn) return;
    setSynthesis(buildSynthesis(drawn));
  };

  const downloadPDF = () => {
    if (!drawn) return;
    const cards: CardReading[] = drawn.map((d) => ({
      position: d.label,
      card: d.card,
      isReversed: d.isReversed,
      narrative: d.isReversed ? d.card.reversed : d.card.upright,
    }));
    const reading: FullReading = {
      opening: "This reading maps the shadow patterns inherited through the family system and the path to integration.",
      cards,
      synthesis: synthesis || buildSynthesis(drawn),
    };
    const html = generateClientReportHTML(reading, clientName || "Client", clientEmail || "");
    openReportForPrint(html);
  };

  const toggleGroup = (group: string) => {
    setExpandedGroups((prev) => ({ ...prev, [group]: !prev[group] }));
  };

  const groups = drawn
    ? [...new Set(drawn.map((d) => d.group))]
    : [];

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-serif font-bold text-primary">Full Transformation Reading</h1>
          <Badge variant="outline" className="border-primary/40 text-primary font-serif">9 Cards</Badge>
        </div>
        <p className="text-muted-foreground max-w-2xl">
          A deep family-system reading using the Archetype &amp; Shadow Oracle. Maps shadow patterns inherited across three generations and the path toward conscious integration.
        </p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 space-y-4">
        <h2 className="font-serif font-semibold text-foreground">Client Details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="client-name">Client Name</Label>
            <Input
              id="client-name"
              data-testid="input-client-name"
              placeholder="Enter client name"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="client-email">Client Email (optional)</Label>
            <Input
              id="client-email"
              data-testid="input-client-email"
              type="email"
              placeholder="client@example.com"
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
            />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button
            data-testid="btn-draw-transformation"
            onClick={drawAllCards}
            className="gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            {drawn ? "Redraw All Cards" : "Draw 9 Cards"}
          </Button>
          {drawn && (
            <>
              {!synthesis && (
                <Button
                  data-testid="btn-generate-synthesis"
                  variant="outline"
                  onClick={generateSynthesis}
                  className="gap-2 border-primary/40 text-primary hover:bg-primary/10"
                >
                  <Sparkles className="w-4 h-4" />
                  Generate Full Reading
                </Button>
              )}
              <Button
                data-testid="btn-download-pdf"
                variant="outline"
                onClick={downloadPDF}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                Download PDF Report
              </Button>
            </>
          )}
        </div>
      </div>

      {drawn && (
        <div className="space-y-6 animate-in fade-in duration-700">
          {groups.map((group) => {
            const groupCards = drawn.filter((d) => d.group === group);
            const isExpanded = expandedGroups[group] !== false;
            return (
              <div key={group} className="bg-card border border-border rounded-xl overflow-hidden">
                <button
                  data-testid={`group-${group.toLowerCase().replace(/\s+/g, "-")}`}
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-secondary/30 transition-colors"
                  onClick={() => toggleGroup(group)}
                >
                  <div>
                    <h3 className="font-serif font-bold text-foreground">{group}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {groupCards.map((c) => c.card.name).join(" · ")}
                    </p>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  )}
                </button>
                {isExpanded && (
                  <div className="px-6 pb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 border-t border-border pt-4">
                    {groupCards.map((d, i) => (
                      <div key={i} className="flex flex-col items-center">
                        <div className="text-center mb-3 w-full">
                          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{d.label}</p>
                          <p className="text-xs text-muted-foreground/70 mt-0.5">{d.sublabel}</p>
                        </div>
                        <div
                          data-testid={`transformation-card-${d.label.toLowerCase().replace(/\s+/g, "-")}`}
                          onClick={() => setViewCard(d)}
                          className="bg-background border border-border rounded-xl p-4 cursor-pointer hover:border-primary transition-all flex flex-col items-center justify-center text-center aspect-[2/3] w-full max-w-[160px] relative overflow-hidden group shadow"
                          style={{ transform: d.isReversed ? "rotate(180deg)" : "none" }}
                        >
                          <div
                            className="absolute inset-x-0 top-0 h-1"
                            style={{ backgroundColor: categoryInfo[d.card.category].color }}
                          />
                          <div
                            className="font-serif text-2xl font-bold text-muted-foreground/20 mb-2"
                            style={{ transform: d.isReversed ? "rotate(180deg)" : "none" }}
                          >
                            {d.card.number}
                          </div>
                          <h4
                            className="font-serif font-bold text-foreground group-hover:text-primary transition-colors text-sm"
                            style={{ transform: d.isReversed ? "rotate(180deg)" : "none" }}
                          >
                            {d.card.name}
                          </h4>
                        </div>
                        {d.isReversed && (
                          <span className="text-xs text-destructive mt-2 font-medium uppercase tracking-wider">Reversed</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {synthesis && (
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 space-y-3 animate-in fade-in duration-500">
              <h3 className="font-serif text-xl font-bold text-primary flex items-center gap-2">
                <Sparkles className="w-5 h-5" /> Reading Synthesis
              </h3>
              <div className="space-y-3">
                {synthesis.split("\n\n").map((para, i) => (
                  <p key={i} className="text-muted-foreground leading-relaxed" data-testid={`synthesis-para-${i}`}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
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
                    color: categoryInfo[viewCard.card.category].color,
                    borderColor: categoryInfo[viewCard.card.category].color,
                  }}
                >
                  {categoryInfo[viewCard.card.category].label}
                </Badge>
                <span className="text-xs text-muted-foreground uppercase tracking-widest">{viewCard.label}</span>
              </div>
              <DialogTitle className="text-2xl font-serif font-bold text-primary">
                {viewCard.card.name} {viewCard.isReversed ? "(Reversed)" : ""}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div className="flex flex-wrap gap-2">
                {viewCard.card.keywords.map((kw) => (
                  <Badge key={kw} variant="secondary">{kw}</Badge>
                ))}
              </div>
              <div className={`p-4 rounded-lg border ${viewCard.isReversed ? "border-destructive/30 bg-destructive/10" : "border-primary/30 bg-primary/5"}`}>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  {viewCard.isReversed ? "Reversed Meaning" : "Upright Meaning"}
                </p>
                <p className="text-sm text-foreground/90">
                  {viewCard.isReversed ? viewCard.card.reversed : viewCard.card.upright}
                </p>
              </div>
              <div className="bg-background/50 p-4 rounded-lg border border-border/50">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Description</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{viewCard.card.description}</p>
              </div>
              <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">Transformational Advice</p>
                <p className="text-sm italic text-foreground/90">{viewCard.card.advice}</p>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
