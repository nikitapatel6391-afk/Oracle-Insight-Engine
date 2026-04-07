export interface ClientReport {
  id: string;
  clientName: string;
  clientEmail: string;
  spreadName: string;
  date: string;
  createdAt: number;
  html: string;
}

const REPORTS_KEY = "tarot_client_reports";

export function loadReports(): ClientReport[] {
  try {
    const raw = localStorage.getItem(REPORTS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ClientReport[];
  } catch {
    return [];
  }
}

export function saveReport(report: ClientReport): void {
  const existing = loadReports();
  const updated = [report, ...existing];
  localStorage.setItem(REPORTS_KEY, JSON.stringify(updated));
}

export function deleteReport(id: string): ClientReport[] {
  const existing = loadReports();
  const updated = existing.filter((r) => r.id !== id);
  localStorage.setItem(REPORTS_KEY, JSON.stringify(updated));
  return updated;
}
