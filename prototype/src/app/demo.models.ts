export type Persona = 'Mitglied' | 'Budgetverantwortlicher' | 'Kassenwart';

export type StatusTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export type BudgetTransactionStatus =
  | 'Eingereicht'
  | 'In Prüfung'
  | 'Freigegeben'
  | 'Abgelehnt'
  | 'Ausgezahlt'
  | 'Exportiert'
  | 'Klärfall';

export type DonationConfidence = 'Eindeutig' | 'Wahrscheinlich' | 'Unklar';

export type DonationPaymentMethod = 'Überweisung' | 'PayPal' | 'Bar';

export type DonationAdminStatus =
  | 'Neu'
  | 'Zugeordnet'
  | 'Klärfall'
  | 'Bescheinigung offen'
  | 'Bescheinigt';

export type ReceiptSubmissionStatus = 'Entwurf' | 'Eingereicht' | 'In Prüfung' | 'Freigegeben';

export type PayoutStatus = 'Offen' | 'Vorbereitet' | 'Ausgezahlt';

export type BankTransferStatus = 'Neu' | 'Empfohlen' | 'Zugeordnet' | 'Umbuchung' | 'Unklar';

export type BankTransferDirection = 'Eingang' | 'Ausgang';

export interface DemoNavItem {
  label: string;
  description: string;
  route: string;
  icon: 'dashboard' | 'expense' | 'donation' | 'association' | 'receipt' | 'bank';
}

export interface DemoStep {
  id: string;
  label: string;
  detail: string;
  done: boolean;
}

export interface Metric {
  label: string;
  value: string;
  detail: string;
  tone: StatusTone;
}

export interface AuditEventDemo {
  id: string;
  actor: string;
  action: string;
  reason: string;
  target: string;
  time: string;
}

export interface ExpenseDemo {
  id: string;
  submitter: string;
  vendor: string;
  amount: number;
  budget: string;
  status: string;
  receiptStatus: string;
  allocation: { purpose: string; amount: number }[];
}

export interface DonationIntentDemo {
  purpose: string;
  amount: number;
  donorName: string;
  receiptRequested: boolean;
  reference: string;
  status: string;
}

export interface DonationCaseDemo {
  id: string;
  sender: string;
  amount: number;
  purposeHint: string;
  confidence: DonationConfidence;
  status: string;
}

export interface ChurchOverviewDemo {
  name: string;
  city: string;
  balance: string;
  openApprovals: number;
  missingReceipts: number;
  unclearDonations: number;
  closeStatus: string;
}

export interface BudgetDemo {
  id: string;
  name: string;
  owner: string;
  period: string;
  responsible: string;
  limit: number;
  used: number;
  committed: number;
  available: number;
  purposes: string[];
  status: 'Aktiv' | 'Warnung' | 'Gesperrt';
}

export interface BudgetTransactionDemo {
  id: string;
  budgetId: string;
  date: string;
  submitter: string;
  vendor: string;
  description: string;
  amount: number;
  purpose: string;
  status: BudgetTransactionStatus;
  payoutStatus: PayoutStatus;
  receiptFile: string;
  exported: boolean;
}

export interface ReceiptSubmissionDraft {
  fileName: string;
  vendor: string;
  amount: number;
  receiptDate: string;
  budgetId: string;
  purpose: string;
  note: string;
}

export interface ReceiptSubmissionDemo extends ReceiptSubmissionDraft {
  id: string;
  submittedAt: string;
  status: ReceiptSubmissionStatus;
  payoutStatus: PayoutStatus;
}

export interface DonationAdminDemo {
  id: string;
  date: string;
  donorName: string;
  sender: string;
  amount: number;
  paymentMethod: DonationPaymentMethod;
  detectedPurpose: string;
  selectedPurpose: string;
  confidence: DonationConfidence;
  receiptRequested: boolean;
  status: DonationAdminStatus;
  address: string;
  phone: string;
  note: string;
}

export interface DonationReceiptDemo {
  id: string;
  donorName: string;
  donationIds: string[];
  amount: number;
  mode: 'Einzelbescheinigung' | 'Jahresbescheinigung';
  status: 'Entwurf' | 'Erstellt' | 'Korrigiert';
  createdAt: string;
}

export interface BankTransferDemo {
  id: string;
  bookingDate: string;
  accountName: string;
  counterparty: string;
  remittance: string;
  amount: number;
  direction: BankTransferDirection;
  status: BankTransferStatus;
  suggestedReceiptIds: string[];
  matchedReceiptIds: string[];
  confidence: number;
}
