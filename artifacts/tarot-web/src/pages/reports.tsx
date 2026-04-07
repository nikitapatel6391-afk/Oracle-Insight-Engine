import { useState, useEffect } from "react";
import { FileText, Edit3, Plus, Trash2, Download, Eye, X, Calendar, User, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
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
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [editingNote, setEditingNote] = useState<SessionNote | null>(null);
  const [clientName, setClientName] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [viewingNote, setViewingNote] = useState<SessionNote | null>(null);

  // Reports state
  const [reports, setReports] = useState<ClientReport[]>([]);
  const [viewingReport, setViewingReport] = useState<ClientReport | null>(null);

  useEffect(() => {
    if (isPremium) {
      setNotes(loadNotes());
      setReports(loadReports());
    }
  }, [isPremium]);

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

  if (!isPremium) {
    return (
      <PremiumPaywall
        featureName="Client Notes & Reports"
        featureDescription="Keep private, organized notes for each client reading. Track card selections, observations, and follow-up insights. Access and re-download generated client reports."
      />
    );
  }

  // Note handlers
  const openNewNote = () => {
    setEditingNote(null);
    setClientName("");
    setNoteContent("");
    setShowNoteModal(true);
  };

  const openEditNote = (note: SessionNote) => {
    setEditingNote(note);
    setClientName(note.clientName);
    setNoteContent(note.content);
    setShowNoteModal(true);
  };

  const handleSaveNote = () => {
    if (!clientName.trim() && !noteContent.trim()) {
      setShowNoteModal(false);
      return;
    }
    const now = Date.now();
    let updated: SessionNote[];
    if (editingNote) {
      updated = notes.map((n) =>
        n.id === editingNote.id
          ? { ...n, clientName: clientName.trim() || "Unnamed Client", content: noteContent.trim(), date: formatDate(now) }
          : n
      );
    } else {
      const newNote: SessionNote = {
        id: now.toString() + Math.random().toString(36).slice(2, 7),
        clientName: clientName.trim() || "Unnamed Client",
        date: formatDate(now),
        content: noteContent.trim(),
        createdAt: now,
      };
      updated = [newNote, ...notes];
    }
    setNotes(updated);
    saveNotes(updated);
    setShowNoteModal(false);
  };

  const handleDeleteNote = (id: string) => {
    if (confirm("Are you sure you want to delete this session note?")) {
      const updated = notes.filter((n) => n.id !== id);
      setNotes(updated);
      saveNotes(updated);
      setViewingNote(null);
    }
  };

  // Report handlers
  const handleDeleteReport = (id: string) => {
    if (confirm("Remove this report from your list? The downloaded file is not affected.")) {
      const updated = deleteReport(id);
      setReports(updated);
    }
  };

  const handleRedownload = (report: ClientReport) => {
    const blob = new Blob([report.html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${report.clientName.replace(/\s+/g, "_")}_Shadow_Reading.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleViewReport = (report: ClientReport) => {
    const win = window.open("", "_blank");
    if (win) {
      win.document.write(report.html);
      win.document.close();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-serif font-bold text-primary">Client Notes & Reports</h1>
        <p className="text-sm text-muted-foreground mt-1">Session notes & generated client reports</p>
      </div>

      {/* Tab Selector */}
      <div className="flex gap-2 p-1 bg-card border border-border rounded-xl w-fit">
        <button
          onClick={() => setActiveTab("notes")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === "notes"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
          }`}
        >
          <Edit3 className="w-4 h-4" />
          Session Notes
        </button>
        <button
          onClick={() => setActiveTab("reports")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === "reports"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
          }`}
        >
          <FileText className="w-4 h-4" />
          Client Reports
          {reports.length > 0 && (
            <span className={`text-xs rounded-full px-1.5 py-0.5 ${
              activeTab === "reports" ? "bg-primary-foreground/20 text-primary-foreground" : "bg-primary/20 text-primary"
            }`}>
              {reports.length}
            </span>
          )}
        </button>
      </div>

      {/* Session Notes Tab */}
      {activeTab === "notes" && (
        <div className="space-y-4">
          {notes.length === 0 ? (
            <div className="bg-card border border-border rounded-xl p-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                <Edit3 className="w-8 h-8 text-primary/60" />
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-2">No session notes yet</h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-sm mx-auto">
                Keep private notes for each client reading. Track observations, card selections, and follow-up insights.
              </p>
              <Button onClick={openNewNote} className="gap-2">
                <Plus className="w-4 h-4" /> Create First Note
              </Button>
            </div>
          ) : (
            <>
              <div className="flex justify-end">
                <Button onClick={openNewNote} className="gap-2">
                  <Plus className="w-4 h-4" /> New Note
                </Button>
              </div>
              <div className="grid gap-3">
                {notes.map((note) => (
                  <div
                    key={note.id}
                    onClick={() => setViewingNote(note)}
                    className="bg-card border border-border rounded-xl p-4 cursor-pointer hover:border-primary/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <User className="w-3.5 h-3.5 text-muted-foreground" />
                          <span className="font-medium text-foreground">{note.clientName}</span>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {note.content || "No content"}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
                        <Calendar className="w-3 h-3" />
                        {note.date}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Client Reports Tab */}
      {activeTab === "reports" && (
        <div className="space-y-4">
          {reports.length === 0 ? (
            <div className="bg-card border border-border rounded-xl p-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-primary/60" />
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-2">No client reports yet</h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                Generate a reading in the Transformation tab, then use &quot;Client Report&quot; to create your first report
              </p>
            </div>
          ) : (
            <div className="grid gap-3">
              {reports.map((report) => (
                <div
                  key={report.id}
                  className="bg-card border border-border rounded-xl p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <User className="w-3.5 h-3.5 text-muted-foreground" />
                        <span className="font-medium text-foreground">{report.clientName}</span>
                        <span className="text-xs text-primary bg-primary/10 rounded px-1.5 py-0.5">
                          {report.spreadName}
                        </span>
                      </div>
                      {report.clientEmail && (
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                          <Mail className="w-3 h-3" />
                          {report.clientEmail}
                        </div>
                      )}
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {report.date}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleViewReport(report)}
                        className="h-8 w-8 p-0"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleRedownload(report)}
                        className="h-8 w-8 p-0"
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDeleteReport(report.id)}
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Note Editor Modal */}
      <Dialog open={showNoteModal} onOpenChange={setShowNoteModal}>
        <DialogContent className="max-w-lg bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-serif">
              {editingNote ? "Edit Session Note" : "New Session Note"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="note-client-name">Client Name</Label>
              <Input
                id="note-client-name"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Priya Sharma"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="note-content">Notes</Label>
              <Textarea
                id="note-content"
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="Card selections, observations, follow-up insights..."
                rows={8}
                className="resize-none"
              />
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setShowNoteModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveNote}>
                {editingNote ? "Save Changes" : "Create Note"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Note Viewer Modal */}
      <Dialog open={!!viewingNote} onOpenChange={(o) => !o && setViewingNote(null)}>
        {viewingNote && (
          <DialogContent className="max-w-lg bg-card border-border">
            <DialogHeader>
              <div className="flex items-center justify-between">
                <div>
                  <DialogTitle className="font-serif">{viewingNote.clientName}</DialogTitle>
                  <p className="text-xs text-muted-foreground mt-1">{viewingNote.date}</p>
                </div>
              </div>
            </DialogHeader>
            <div className="space-y-4">
              <div className="bg-background/50 rounded-lg p-4 border border-border/50">
                <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                  {viewingNote.content || "No content"}
                </p>
              </div>
              <div className="flex gap-3 justify-end">
                <Button
                  variant="outline"
                  onClick={() => handleDeleteNote(viewingNote.id)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4 mr-2" /> Delete
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setViewingNote(null);
                    openEditNote(viewingNote);
                  }}
                >
                  <Edit3 className="w-4 h-4 mr-2" /> Edit
                </Button>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
