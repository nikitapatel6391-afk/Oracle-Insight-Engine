import { useState } from "react";
import { Sparkles, RefreshCw, BookOpen } from "lucide-react";
import { allCards, TarotCard, categoryInfo } from "@/data/cards";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type SpreadType = "yes-no" | "past-present-future" | "relationship" | "celtic-cross";

interface SpreadPosition {
  id: string;
  label: string;
  description: string;
}

const spreads: Record<SpreadType, { name: string; positions: SpreadPosition[] }> = {
  "yes-no": {
    name: "Yes/No (1 Card)",
    positions: [{ id: "ans", label: "The Answer", description: "The card reveals the energy around your question" }]
  },
  "past-present-future": {
    name: "Past, Present, Future (3 Cards)",
    positions: [
      { id: "p1", label: "Past", description: "What has shaped this situation" },
      { id: "p2", label: "Present", description: "The current energy at play" },
      { id: "p3", label: "Future", description: "What is emerging" }
    ]
  },
  "relationship": {
    name: "Relationship (6 Cards)",
    positions: [
      { id: "r1", label: "You", description: "Your current energy" },
      { id: "r2", label: "Them", description: "Their current energy" },
      { id: "r3", label: "The Connection", description: "The bond between you" },
      { id: "r4", label: "What You Bring", description: "Your gifts to this relationship" },
      { id: "r5", label: "What They Bring", description: "Their gifts" },
      { id: "r6", label: "Outcome", description: "Where this is heading" }
    ]
  },
  "celtic-cross": {
    name: "Celtic Cross (10 Cards)",
    positions: [
      { id: "c1", label: "Present", description: "The current situation" },
      { id: "c2", label: "Challenge", description: "What crosses or opposes you" },
      { id: "c3", label: "Past", description: "Recent influences fading away" },
      { id: "c4", label: "Future", description: "What is approaching" },
      { id: "c5", label: "Above", description: "Conscious goals and ideals" },
      { id: "c6", label: "Below", description: "Unconscious foundations" },
      { id: "c7", label: "Advice", description: "Recommended approach" },
      { id: "c8", label: "External Influences", description: "Environment and others" },
      { id: "c9", label: "Hopes & Fears", description: "Inner state and expectations" },
      { id: "c10", label: "Outcome", description: "The ultimate result" }
    ]
  }
};

interface DrawnCard {
  card: TarotCard;
  reversed: boolean;
  positionLabel: string;
  positionDescription: string;
}

export default function Reading() {
  const [spreadType, setSpreadType] = useState<SpreadType>("past-present-future");
  const [drawnCards, setDrawnCards] = useState<DrawnCard[] | null>(null);
  const [narrative, setNarrative] = useState<string | null>(null);
  const [viewCard, setViewCard] = useState<DrawnCard | null>(null);

  const drawCards = () => {
    const deck = [...allCards].sort(() => Math.random() - 0.5);
    const positions = spreads[spreadType].positions;
    
    const drawn = positions.map((pos, index) => {
      const card = deck[index];
      const reversed = Math.random() < 0.3; // 30% chance reversed
      return {
        card,
        reversed,
        positionLabel: pos.label,
        positionDescription: pos.description
      };
    });
    
    setDrawnCards(drawn);
    setNarrative(null);
  };

  const generateNarrative = () => {
    if (!drawnCards) return;

    let text = `In this ${spreads[spreadType].name} reading, we see a complex interplay of energies. `;
    
    drawnCards.forEach(d => {
      const meaning = d.reversed ? d.card.reversed : d.card.upright;
      const state = d.reversed ? "in a reversed position" : "upright";
      text += `In the position of ${d.positionLabel}, ${d.card.name} appears ${state}, suggesting: ${meaning.toLowerCase()} `;
    });

    text += "This combination asks you to reflect deeply on these themes and how they intertwine in your current journey.";
    
    setNarrative(text);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-primary mb-2">Spread Reading</h1>
        <p className="text-muted-foreground">Draw cards and generate intuitive narratives for your sessions.</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 bg-card p-4 rounded-xl border border-border">
        <div className="w-full sm:w-64">
          <Select value={spreadType} onValueChange={(v) => setSpreadType(v as SpreadType)}>
            <SelectTrigger data-testid="select-spread" className="w-full">
              <SelectValue placeholder="Select a spread..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="yes-no">Yes/No (1 Card)</SelectItem>
              <SelectItem value="past-present-future">Past, Present, Future (3 Cards)</SelectItem>
              <SelectItem value="relationship">Relationship (6 Cards)</SelectItem>
              <SelectItem value="celtic-cross">Celtic Cross (10 Cards)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button data-testid="btn-draw" onClick={drawCards} className="w-full sm:w-auto gap-2">
          <RefreshCw className="w-4 h-4" /> Draw Cards
        </Button>
      </div>

      {drawnCards && (
        <div className="space-y-8 animate-in fade-in duration-700">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {drawnCards.map((d, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="text-center mb-3">
                  <h4 className="font-serif font-bold text-foreground">{d.positionLabel}</h4>
                  <p className="text-xs text-muted-foreground">{d.positionDescription}</p>
                </div>
                
                <div 
                  data-testid={`drawn-card-${i}`}
                  onClick={() => setViewCard(d)}
                  className="bg-card border border-border rounded-xl p-4 cursor-pointer hover:border-primary transition-all flex flex-col items-center justify-center text-center aspect-[2/3] w-full max-w-[200px] relative overflow-hidden group shadow-lg"
                  style={{ transform: d.reversed ? 'rotate(180deg)' : 'none' }}
                >
                  <div 
                    className="absolute inset-x-0 top-0 h-1" 
                    style={{ backgroundColor: categoryInfo[d.card.category].color }}
                  />
                  <div className="font-serif text-3xl font-bold text-muted-foreground/30 mb-2" style={{ transform: d.reversed ? 'rotate(180deg)' : 'none' }}>
                    {d.card.number}
                  </div>
                  <h3 className="font-serif font-bold text-foreground group-hover:text-primary transition-colors" style={{ transform: d.reversed ? 'rotate(180deg)' : 'none' }}>
                    {d.card.name}
                  </h3>
                </div>
                {d.reversed && (
                  <span className="text-xs text-destructive mt-2 font-medium uppercase tracking-wider">Reversed</span>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-center border-t border-border pt-8">
            {!narrative ? (
              <Button data-testid="btn-generate-narrative" size="lg" onClick={generateNarrative} className="gap-2">
                <BookOpen className="w-5 h-5" /> Generate Narrative Reading
              </Button>
            ) : (
              <Card className="w-full p-6 bg-card/50 border-primary/20">
                <h3 className="font-serif text-xl font-bold text-primary mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" /> Reading Synthesis
                </h3>
                <p className="text-muted-foreground leading-relaxed text-lg" data-testid="text-narrative">
                  {narrative}
                </p>
              </Card>
            )}
          </div>
        </div>
      )}

      <Dialog open={!!viewCard} onOpenChange={(o) => !o && setViewCard(null)}>
        {viewCard && (
          <DialogContent className="max-w-md bg-card border-border text-card-foreground">
            <DialogHeader>
              <div className="text-center mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {viewCard.positionLabel}
                </span>
              </div>
              <DialogTitle className="text-2xl font-serif font-bold text-center text-primary flex flex-col items-center gap-2">
                {viewCard.card.name} {viewCard.reversed ? "(Reversed)" : ""}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className={`p-4 rounded-lg border ${viewCard.reversed ? 'border-destructive/30 bg-destructive/10' : 'border-primary/30 bg-primary/5'}`}>
                <h4 className="font-serif font-semibold mb-2">
                  {viewCard.reversed ? "Reversed Meaning" : "Upright Meaning"}
                </h4>
                <p className="text-sm text-foreground/90">
                  {viewCard.reversed ? viewCard.card.reversed : viewCard.card.upright}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {viewCard.card.description}
                </p>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
