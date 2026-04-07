import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { allCards, categoryInfo, TarotCard, CardCategory } from "@/data/cards";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<CardCategory | "all">("all");
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);

  const filteredCards = useMemo(() => {
    return allCards.filter(card => {
      const matchesSearch = card.name.toLowerCase().includes(search.toLowerCase()) || 
                            card.keywords.some(k => k.toLowerCase().includes(search.toLowerCase()));
      const matchesFilter = filter === "all" || card.category === filter;
      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-primary mb-2">Card Library</h1>
          <p className="text-muted-foreground">Browse the Archetype & Shadow Oracle deck.</p>
        </div>
        
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          <Button 
            data-testid="filter-all"
            variant={filter === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
            className="rounded-full whitespace-nowrap"
          >
            All Cards
          </Button>
          {(Object.keys(categoryInfo) as CardCategory[]).map(cat => (
            <Button
              key={cat}
              data-testid={`filter-${cat}`}
              variant={filter === cat ? "default" : "outline"}
              onClick={() => setFilter(cat)}
              className="rounded-full whitespace-nowrap"
              style={filter === cat ? { backgroundColor: categoryInfo[cat].color, color: "#000" } : { borderColor: categoryInfo[cat].color, color: categoryInfo[cat].color }}
            >
              {categoryInfo[cat].label}
            </Button>
          ))}
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input 
          data-testid="search-cards"
          placeholder="Search cards by name or keyword..." 
          className="pl-10 h-12 bg-card/50 border-border"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filteredCards.map(card => (
          <div 
            key={card.id}
            data-testid={`card-${card.id}`}
            onClick={() => setSelectedCard(card)}
            className="bg-card border border-border rounded-xl p-4 cursor-pointer hover:border-primary transition-colors flex flex-col items-center justify-center text-center aspect-[2/3] relative overflow-hidden group"
          >
            <div 
              className="absolute inset-x-0 top-0 h-1" 
              style={{ backgroundColor: categoryInfo[card.category].color }}
            />
            <div className="font-serif text-3xl font-bold text-muted-foreground/30 mb-2">{card.number}</div>
            <h3 className="font-serif font-bold text-foreground group-hover:text-primary transition-colors">{card.name}</h3>
            <p className="text-xs text-muted-foreground mt-2 uppercase tracking-wider">{card.category}</p>
          </div>
        ))}
      </div>

      {filteredCards.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No cards found matching your search.
        </div>
      )}

      <Dialog open={!!selectedCard} onOpenChange={(open) => !open && setSelectedCard(null)}>
        {selectedCard && (
          <DialogContent className="max-w-2xl bg-card border-border text-card-foreground">
            <DialogHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="outline" style={{ color: categoryInfo[selectedCard.category].color, borderColor: categoryInfo[selectedCard.category].color }}>
                  {categoryInfo[selectedCard.category].label}
                </Badge>
                <span className="font-serif text-muted-foreground">Card No. {selectedCard.number}</span>
              </div>
              <DialogTitle className="text-3xl font-serif font-bold text-primary">{selectedCard.name}</DialogTitle>
            </DialogHeader>
            
            <div className="mt-4 space-y-6 max-h-[60vh] overflow-y-auto pr-2">
              <div className="flex flex-wrap gap-2">
                {selectedCard.keywords.map(kw => (
                  <Badge key={kw} variant="secondary" className="bg-secondary text-secondary-foreground">{kw}</Badge>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-background/50 p-4 rounded-lg border border-border/50">
                  <h4 className="font-serif font-semibold text-primary mb-2 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary" /> Upright
                  </h4>
                  <p className="text-sm text-muted-foreground">{selectedCard.upright}</p>
                </div>
                <div className="bg-background/50 p-4 rounded-lg border border-border/50">
                  <h4 className="font-serif font-semibold text-muted-foreground mb-2 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full border border-muted-foreground" /> Reversed
                  </h4>
                  <p className="text-sm text-muted-foreground">{selectedCard.reversed}</p>
                </div>
              </div>

              <div>
                <h4 className="font-serif font-semibold text-foreground mb-2 text-lg">Description</h4>
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {selectedCard.description}
                </p>
              </div>

              <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg">
                <h4 className="font-serif font-semibold text-primary mb-1">Transformational Advice</h4>
                <p className="text-sm italic text-foreground/90">{selectedCard.advice}</p>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
