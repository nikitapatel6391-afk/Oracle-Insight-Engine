import { useState, useEffect } from "react";
import { Edit3, FileText, Plus, Trash2, Download, Book, ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { usePremium } from "@/contexts/PremiumContext";
import { PremiumPaywall } from "@/components/PremiumPaywall";
import { loadReports, deleteReport, type ClientReport } from "@/utils/reportsStorage";

interface SessionNote {
  id: string;
  clientName: string;
  date: string;
  content: string;
  createdAt: number;
}

const NOTES_KEY = "tarot_session_notes";

function loadNotes(): SessionNote[] {
  try {
    const raw = localStorage.getItem(NOTES_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as SessionNote[];
  } catch {
    return [];
  }
}

function saveNotes(notes: SessionNote[]): void {
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

function formatDate(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleDateString("en-AU", { month: "short", day: "numeric", year: "numeric" });
}

type Tab = "notes" | "reports";

export default function Reports() {
  const { isPremium, isLoading } = usePremium();
  const [activeTab, setActiveTab] = useState<Tab>("notes");

  // Notes state
  const [notes, setNotes] = useState<SessionNote[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingNote, setEditingNote] = useState<SessionNote | null>(null);
  const [clientName, setClientName] = useState("");
  const [content, setContent] = useState("");
  const [viewingNote, setViewingNote] = useState<SessionNote | null>(null);

  // Reports state
  const [reports, setReports] = useState<ClientReport[]>([]);
  const [resharingId, setResharingId] = useState<string | null>(null);

  useEffect(() => {
    if (isPremium) {
      setNotes(loadNotes());
      setReports(loadReports());
    }
  }, [isPremium]);

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Show paywall if not premium
  if (!isPremium) {
    return (
      <PremiumPaywall
        featureName="Session Notes & Reports"
        featureDescription="Keep private, organized notes for each client reading — track card selections, observations, and follow-up insights. Generate beautiful client reports."
      />
    );
  }

  // Notes handlers
  const openNewNote = () => {
    setEditingNote(null);
    setClientName("");
    setContent("");
    setShowModal(true);
  };

  const openEditNote = (note: SessionNote) => {
    setEditingNote(note);
    setClientName(note.clientName);
    setContent(note.content);
    setShowModal(true);
  };

  const handleSaveNote = () => {
    if (!clientName.trim() && !content.trim()) {
      setShowModal(false);
      return;
    }
    const now = Date.now();
    let updated: SessionNote[];
    if (editingNote) {
      updated = notes.map((n) =>
        n.id === editingNote.id
          ? { ...n, clientName: clientName.trim() || "Unnamed Client", content: content.trim(), date: formatDate(now) }
          : n
      );
    } else {
      const newNote: SessionNote = {
        id: now.toString() + Math.random().toString(36).slice(2, 7),
        clientName: clientName.trim() || "Unnamed Client",
        date: formatDate(now),
        content: content.trim(),
        createdAt: now,
      };
      updated = [newNote, ...notes];
    }
    setNotes(updated);
    saveNotes(updated);
    setShowModal(false);
  };

  const handleDeleteNote = (id: string) => {
    if (confirm("Are you sure you want to delete this session note?")) {
      const updated = notes.filter((n) => n.id !== id);
      setNotes(updated);
      saveNotes(updated);
      setViewingNote(null);
    }
  };

  // Reports handlers
  const handleDeleteReport = (id: string) => {
    if (confirm("Remove this report from your list? The downloaded file is not affected.")) {
      const updated = deleteReport(id);
      setReports(updated);
    }
  };

  const handleReshare = async (report: ClientReport) => {
    setResharingId(report.id);
    try {
      const blob = new Blob([report.html], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${report.clientName.replace(/\s+/g, "_")}_Shadow_Reading.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Error re-sharing report:", err);
    } finally {
      setResharingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-border pb-4">
        <h1 className="text-3xl font-serif font-bold text-primary">Client Notes & Reports</h1>
        <p className="text-sm text-muted-foreground mt-1">Session notes & client reports</p>

        {/* Tab control */}
        <div className="flex mt-4 bg-card border border-border rounded-xl p-1 max-w-md">
          <button
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${
              activeTab === "notes"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("notes")}
          >
            <Edit3 className="w-4 h-4" />
            Session Notes
          </button>
          <button
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${
              activeTab === "reports"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("reports")}
          >
            <FileText className="w-4 h-4" />
            Client Reports
            {reports.length > 0 && (
              <span className={`ml-1 text-xs font-bold ${activeTab === "reports" ? "text-primary-foreground" : "text-muted-foreground"}`}>
                {reports.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Notes Tab */}
      {activeTab === "notes" && (
        <>
          {notes.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <div className="w-20 h-20 rounded-2xl bg-card border border-border flex items-center justify-center">
                <Book className="w-9 h-9 text-primary/60" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">No session notes yet</h2>
              <p className="text-sm text-muted-foreground text-center max-w-xs">
                Keep private notes for each client reading
              </p>
              <Button onClick={openNewNote} className="mt-2 gap-2">
                <Plus className="w-4 h-4" />
                Create First Note
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex justify-end">
                <Button onClick={openNewNote} className="gap-2">
                  <Plus className="w-4 h-4" />
                  New Note
                </Button>
              </div>
              <div className="grid gap-3">
                {notes.map((note) => (
                  <button
                    key={note.id}
                    className="text-left bg-card border border-border rounded-xl p-4 hover:border-primary/50 transition-all w-full"
                    onClick={() => setViewingNote(note)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-foreground">{note.clientName}</h3>
                      <span className="text-xs text-muted-foreground">{note.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {note.content || "No content"}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Reports Tab */}
      {activeTab === "reports" && (
        <>
          {reports.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <div className="w-20 h-20 rounded-2xl bg-card border border-border flex items-center justify-center">
                <FileText className="w-9 h-9 text-primary/60" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">No client reports yet</h2>
              <p className="text-sm text-muted-foreground text-center max-w-sm">
                Generate a reading in the Transformation page, then tap &quot;Client Report&quot; to create your first report
              </p>
            </div>
          ) : (
            <div className="grid gap-3">
              {reports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center gap-4 bg-card border border-border rounded-xl p-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground truncate">{report.clientName}</h3>
                    {report.clientEmail && (
                      <p className="text-xs text-muted-foreground truncate">{report.clientEmail}</p>
                    )}
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-semibold text-primary bg-primary/15 rounded px-2 py-0.5">
                        {report.spreadName}
                      </span>
                      <span className="text-xs text-muted-foreground">{report.date}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="icon"
                      variant="secondary"
                      className="w-9 h-9"
                      onClick={() => handleReshare(report)}
                      disabled={resharingId === report.id}
                    >
                      {resharingId === report.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Download className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      size="icon"
                      variant="secondary"
                      className="w-9 h-9 text-destructive hover:text-destructive"
                      onClick={() => handleDeleteReport(report.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Note Editor Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-lg bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-serif">
              {editingNote ? "Edit Note" : "New Note"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Client Name</label>
              <Input
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Client name..."
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Notes</label>
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Session notes, card meanings, observations..."
                rows={8}
                className="resize-none"
              />
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveNote}>
                Save Note
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Note Viewer Modal */}
      <Dialog open={!!viewingNote} onOpenChange={() => setViewingNote(null)}>
        <DialogContent className="max-w-lg bg-card border-border">
          {viewingNote && (
            <>
              <DialogHeader>
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setViewingNote(null)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <div className="flex gap-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="w-9 h-9"
                      onClick={() => {
                        setViewingNote(null);
                        setTimeout(() => openEditNote(viewingNote), 100);
                      }}
                    >
                      <Edit3 className="w-4 h-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="w-9 h-9 text-destructive hover:text-destructive"
                      onClick={() => handleDeleteNote(viewingNote.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-serif font-bold text-foreground">{viewingNote.clientName}</h2>
                  <p className="text-sm text-muted-foreground mt-1">{viewingNote.date}</p>
                </div>
                <p className="text-foreground whitespace-pre-wrap leading-relaxed">
                  {viewingNote.content || "No content"}
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
