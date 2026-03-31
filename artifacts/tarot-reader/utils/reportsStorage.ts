import AsyncStorage from "@react-native-async-storage/async-storage";

export interface ClientReport {
  id: string;
  clientName: string;
  clientEmail: string;
  spreadName: string;
  date: string;
  createdAt: number;
  html: string;
}

const REPORTS_KEY = "@tarot_client_reports";

export async function loadReports(): Promise<ClientReport[]> {
  try {
    const raw = await AsyncStorage.getItem(REPORTS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ClientReport[];
  } catch {
    return [];
  }
}

export async function saveReport(report: ClientReport): Promise<void> {
  const existing = await loadReports();
  const updated = [report, ...existing];
  await AsyncStorage.setItem(REPORTS_KEY, JSON.stringify(updated));
}

export async function deleteReport(id: string): Promise<ClientReport[]> {
  const existing = await loadReports();
  const updated = existing.filter((r) => r.id !== id);
  await AsyncStorage.setItem(REPORTS_KEY, JSON.stringify(updated));
  return updated;
}
