import { useState } from "react";
import { FileText, X, User, Mail, Info, Download, CheckCircle, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { generateClientReportHTML } from "@/utils/reportGenerator";
import { saveReport, type ClientReport } from "@/utils/reportsStorage";
import type { FullReading } from "@/utils/reportGenerator";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reading: FullReading;
  spreadName: string;
}

export function ClientReportModal({ open, onOpenChange, reading, spreadName }: Props) {
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [generating, setGenerating] = useState(false);
  const [done, setDone] = useState(false);

  const handleGenerate = async () => {
    if (!clientName.trim()) {
      return;
    }

    setGenerating(true);
    try {
      const html = generateClientReportHTML(reading, clientName.trim(), clientEmail.trim());

      const now = Date.now();
      const reportRecord: ClientReport = {
        id: now.toString() + Math.random().toString(36).slice(2, 7),
        clientName: clientName.trim(),
        clientEmail: clientEmail.trim(),
        spreadName,
        date: new Date(now).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" }),
        createdAt: now,
        html,
      };

      // Download the HTML file
      const blob = new Blob([html], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${clientName.trim().replace(/\s+/g, "_")}_Shadow_Reading.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      // Save to localStorage
      saveReport(reportRecord);
      setDone(true);
    } catch (err) {
      console.error("Error generating report:", err);
    } finally {
      setGenerating(false);
    }
  };

  const handleClose = () => {
    setClientName("");
    setClientEmail("");
    setDone(false);
    onOpenChange(false);
  };

  const handleGenerateAnother = () => {
    setClientName("");
    setClientEmail("");
    setDone(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md bg-card border-border">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <DialogTitle className="font-serif text-lg">Client Report</DialogTitle>
              <p className="text-xs text-primary mt-0.5">{spreadName} Reading</p>
            </div>
          </div>
        </DialogHeader>

        {done ? (
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="w-20 h-20 rounded-full bg-primary/15 border border-primary/25 flex items-center justify-center">
              <CheckCircle className="w-11 h-11 text-primary" />
            </div>
            <h3 className="text-xl font-serif font-bold text-foreground">Report Generated</h3>
            <p className="text-sm text-muted-foreground text-center leading-relaxed">
              The HTML report has been downloaded to your device.
            </p>
            <Button
              variant="outline"
              onClick={handleGenerateAnother}
              className="mt-2"
            >
              Generate Another
            </Button>
          </div>
        ) : (
          <div className="space-y-5">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Enter the client&apos;s details below. A full personalised report will be generated based on the cards in this reading, including card interpretations, journal prompts, and integration guidance.
            </p>

            <div className="space-y-2">
              <Label htmlFor="report-client-name" className="text-sm font-semibold">
                Client Name <span className="text-primary">*</span>
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="report-client-name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="report-client-email" className="text-sm font-semibold">
                Client Email <span className="text-muted-foreground text-xs font-normal">(optional)</span>
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="report-client-email"
                  type="email"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="e.g. priya@example.com"
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex items-start gap-2 bg-primary/10 border border-primary/20 rounded-xl p-3">
              <Info className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-xs text-primary leading-relaxed">
                Report includes: card interpretations, journal prompts, lineage map, integration guidance
              </p>
            </div>

            <Button
              size="lg"
              className="w-full h-12 text-base font-bold gap-2.5 rounded-xl"
              onClick={handleGenerate}
              disabled={generating || !clientName.trim()}
            >
              {generating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating Report...
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  Generate Client Report
                </>
              )}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
