import { useState } from "react";
import { Check, Lock, Unlock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePremium } from "@/contexts/PremiumContext";

const FEATURES_FREE = [
  { label: "Full 100-card reference library", included: true },
  { label: "Search & filter by category", included: true },
  { label: "Complete card meanings & keywords", included: true },
  { label: "Guidebook quick reference", included: true },
  { label: "Manual card spread readings", included: false },
  { label: "Full reading narrative generation", included: false },
  { label: "Session notes with client records", included: false },
  { label: "Upright & reversed meanings in readings", included: false },
];

interface Props {
  featureName: string;
  featureDescription: string;
  onUnlocked?: () => void;
}

export function PremiumPaywall({ featureName, featureDescription, onUnlocked }: Props) {
  const { unlock } = usePremium();
  const [loading, setLoading] = useState(false);
  const [activated, setActivated] = useState(false);

  const handleUnlock = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    await unlock();
    setLoading(false);
    setActivated(true);
    setTimeout(() => onUnlocked?.(), 400);
  };

  return (
    <div className="min-h-[80vh] flex flex-col">
      {/* Header */}
      <div className="border-b border-border pb-4 mb-6">
        <h1 className="text-3xl font-serif font-bold text-primary">Premium</h1>
        <p className="text-sm text-muted-foreground mt-1">Unlock the full practitioner experience</p>
      </div>

      <div className="flex-1 flex flex-col gap-6 max-w-xl mx-auto w-full">
        {/* Hero */}
        <div className="text-center py-6">
          <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-primary tracking-widest font-serif">☽ ◈ ☾</span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-foreground mb-3">Unlock {featureName}</h2>
          <p className="text-muted-foreground leading-relaxed max-w-md mx-auto">{featureDescription}</p>
        </div>

        {/* Feature List */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">
            {"What's included"}
          </h3>
          <div className="space-y-3">
            {FEATURES_FREE.map((f, i) => (
              <div key={i} className="flex items-center gap-3">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    f.included
                      ? "bg-[hsl(var(--archetype-color))]/20"
                      : "bg-primary/20"
                  }`}
                >
                  {f.included ? (
                    <Check className="w-3.5 h-3.5 text-[hsl(var(--archetype-color))]" />
                  ) : (
                    <Lock className="w-3 h-3 text-primary" />
                  )}
                </div>
                <span
                  className={`text-sm ${
                    f.included ? "text-muted-foreground" : "text-foreground font-medium"
                  }`}
                >
                  {f.label}
                </span>
                {!f.included && (
                  <span className="ml-auto text-[10px] font-bold text-primary bg-primary/15 rounded px-1.5 py-0.5 tracking-wide">
                    PRO
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-primary/10 border border-primary/30 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-foreground">Practitioner Premium</h3>
              <p className="text-sm text-muted-foreground mt-1">Everything for your client sessions</p>
            </div>
            <div className="flex items-baseline gap-0.5">
              <span className="text-lg font-bold text-primary">$</span>
              <span className="text-4xl font-bold text-primary font-serif">9</span>
              <span className="text-sm text-muted-foreground">/mo</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <Button
          size="lg"
          className={`w-full h-14 text-base font-bold gap-2.5 rounded-xl shadow-lg ${
            activated
              ? "bg-[hsl(var(--archetype-color))] hover:bg-[hsl(var(--archetype-color))]/90 shadow-[hsl(var(--archetype-color))]/30"
              : "bg-primary hover:bg-primary/90 shadow-primary/30"
          }`}
          onClick={handleUnlock}
          disabled={loading || activated}
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : activated ? (
            <>
              <Check className="w-5 h-5" />
              Premium Activated!
            </>
          ) : (
            <>
              <Unlock className="w-5 h-5" />
              Unlock Premium Access
            </>
          )}
        </Button>

        <button
          className="text-sm text-muted-foreground hover:text-foreground underline transition-colors"
          onClick={handleUnlock}
          disabled={loading}
        >
          Restore purchase
        </button>

        <p className="text-xs text-muted-foreground/70 text-center leading-relaxed">
          Subscription renews automatically. Cancel anytime in your account settings.
          Payment is charged to your account upon confirmation.
        </p>
      </div>
    </div>
  );
}
