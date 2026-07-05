import { computed, Injectable, signal } from '@angular/core';
import {
  AuditEventDemo,
  BankTransferStatus,
  BudgetTransactionStatus,
  DonationAdminDemo,
  DonationIntentDemo,
  ExpenseDemo,
  Persona,
  ReceiptSubmissionDraft
} from './demo.models';
import {
  bankTransfers,
  budgetTransactions,
  budgets,
  donationAdminRows,
  donationCases,
  donationReceipts,
  initialExpense,
  submittedReceipts
} from './demo-data';

const expenseSteps = [
  'eingereicht',
  'beleg',
  'ocr',
  'budget',
  'zweck',
  'freigabe',
  'zahlung',
  'export'
] as const;

@Injectable({ providedIn: 'root' })
export class DemoStateService {
  readonly persona = signal<Persona>('Mitglied');
  readonly expenseStepIndex = signal(0);
  readonly expense = signal<ExpenseDemo>({ ...initialExpense });
  readonly budgets = signal(budgets);
  readonly budgetTransactions = signal(budgetTransactions);
  readonly selectedBudgetId = signal(budgets[0]?.id ?? '');
  readonly budgetStatusFilter = signal<'Alle' | BudgetTransactionStatus>('Alle');
  readonly selectedBudget = computed(
    () => this.budgets().find((budget) => budget.id === this.selectedBudgetId()) ?? this.budgets()[0]
  );
  readonly selectedBudgetTransactions = computed(() => {
    const budgetId = this.selectedBudget()?.id;
    const filter = this.budgetStatusFilter();
    return this.budgetTransactions().filter(
      (transaction) =>
        transaction.budgetId === budgetId && (filter === 'Alle' || transaction.status === filter)
    );
  });
  readonly receiptStepIndex = signal(0);
  readonly receiptDraft = signal<ReceiptSubmissionDraft>({
    fileName: '',
    vendor: '',
    amount: 0,
    receiptDate: '2026-07-05',
    budgetId: budgets[0]?.id ?? '',
    purpose: budgets[0]?.purposes[0] ?? '',
    note: ''
  });
  readonly submittedReceipts = signal(submittedReceipts);
  readonly bankTransfers = signal(bankTransfers);
  readonly bankLastSync = signal('05.07.2026 09:12');
  readonly donationAmount = signal(120);
  readonly donationPurpose = signal('Jugendarbeit');
  readonly donationIntent = signal<DonationIntentDemo | null>(null);
  readonly donationCases = signal(donationCases);
  readonly donationAdminRows = signal(donationAdminRows);
  readonly selectedDonationId = signal(donationAdminRows[0]?.id ?? '');
  readonly selectedDonation = computed(
    () =>
      this.donationAdminRows().find((donation) => donation.id === this.selectedDonationId()) ??
      this.donationAdminRows()[0]
  );
  readonly donationReceipts = signal(donationReceipts);
  readonly donorFlowStepIndex = signal(0);
  readonly donorWantsReceipt = signal<boolean | null>(null);
  readonly donorName = signal('');
  readonly donorAddress = signal('');
  readonly donorPhone = signal('');
  readonly donorPaymentMethod = signal<'PayPal' | 'Überweisung' | null>(null);
  readonly donorReference = computed(() => {
    const purpose = this.donationPurpose();
    const amount = this.donationAmount();
    return `SP-${purpose.slice(0, 3).toUpperCase()}-${amount}-NORD`;
  });
  readonly auditEvents = signal<AuditEventDemo[]>([
    {
      id: 'AUD-1001',
      actor: 'System',
      action: 'Regel-Template geladen',
      reason: 'Standardprozess',
      target: 'Freikirche Nordstadt',
      time: '09:10'
    }
  ]);

  readonly expenseSteps = computed(() =>
    expenseSteps.map((id, index) => ({
      id,
      label:
        [
          'Ausgabe eingereicht',
          'Beleg hochgeladen',
          'OCR geprüft',
          'Budget gewählt',
          'Zweck automatisch verteilt',
          'Freigabe entschieden',
          'Zahlung vorbereitet',
          'SEPA/CSV Export bereit'
        ][index] ?? id,
      detail:
        [
          'Mitglied startet den Vorgang.',
          'Original, Hash und Upload-Zeit werden gesichert.',
          'Betrag, Datum und Händler sind als Vorschlag sichtbar.',
          'Budget Jugend bestimmt Regeln und Freigaben.',
          'Gebundene Mittel werden nachvollziehbar verwendet.',
          'Budgetverantwortliche entscheiden mit Kontext.',
          'Kassenwart sieht Auszahlungsvorschlag.',
          'Export ist bereit, aber keine Bankzahlung wird ausgelöst.'
        ][index] ?? '',
      done: index <= this.expenseStepIndex()
    }))
  );

  nextExpenseStep() {
    this.expenseStepIndex.update((step) => Math.min(step + 1, expenseSteps.length - 1));
    this.syncExpenseStatus();
  }

  previousExpenseStep() {
    this.expenseStepIndex.update((step) => Math.max(step - 1, 0));
    this.syncExpenseStatus();
  }

  resetExpense() {
    this.expenseStepIndex.set(0);
    this.expense.set({ ...initialExpense });
    this.persona.set('Mitglied');
  }

  selectBudget(id: string) {
    this.selectedBudgetId.set(id);
    this.budgetStatusFilter.set('Alle');
  }

  setBudgetStatusFilter(status: 'Alle' | BudgetTransactionStatus) {
    this.budgetStatusFilter.set(status);
  }

  updateBudgetTransactionStatus(id: string, status: BudgetTransactionStatus) {
    this.budgetTransactions.update((transactions) =>
      transactions.map((transaction) =>
        transaction.id === id
          ? {
              ...transaction,
              status,
              payoutStatus:
                status === 'Ausgezahlt' || status === 'Exportiert'
                  ? 'Ausgezahlt'
                  : status === 'Freigegeben'
                    ? 'Vorbereitet'
                    : transaction.payoutStatus,
              exported: status === 'Exportiert' || transaction.exported
            }
          : transaction
      )
    );
  }

  updateReceiptDraft(patch: Partial<ReceiptSubmissionDraft>) {
    this.receiptDraft.update((draft) => ({ ...draft, ...patch }));
  }

  simulateReceiptUpload() {
    this.receiptDraft.update((draft) => ({
      ...draft,
      fileName: 'rechnung-jugendmaterial.pdf',
      vendor: 'Medientechnik Nord',
      amount: 348.9,
      receiptDate: '2026-07-05',
      budgetId: 'budget-youth',
      purpose: 'Jugendspende',
      note: 'Automatisch aus Beleg erkannt.'
    }));
    this.receiptStepIndex.set(1);
  }

  nextReceiptStep() {
    this.receiptStepIndex.update((step) => Math.min(step + 1, 3));
  }

  previousReceiptStep() {
    this.receiptStepIndex.update((step) => Math.max(step - 1, 0));
  }

  submitReceiptDraft() {
    const draft = this.receiptDraft();
    const id = `BEL-2026-${String(this.submittedReceipts().length + 38).padStart(4, '0')}`;
    this.submittedReceipts.update((items) => [
      {
        ...draft,
        id,
        fileName: draft.fileName || 'beleg-upload.pdf',
        vendor: draft.vendor || 'Unbekannter Händler',
        amount: draft.amount || 0,
        submittedAt: '2026-07-05',
        status: 'Eingereicht',
        payoutStatus: 'Offen'
      },
      ...items
    ]);
    this.receiptStepIndex.set(3);
  }

  syncBankAccount() {
    this.bankLastSync.set('Jetzt');
  }

  acceptBankRecommendation(transferId: string) {
    this.bankTransfers.update((transfers) =>
      transfers.map((transfer) =>
        transfer.id === transferId
          ? {
              ...transfer,
              matchedReceiptIds: transfer.suggestedReceiptIds,
              status: transfer.suggestedReceiptIds.length ? 'Zugeordnet' : transfer.status
            }
          : transfer
      )
    );
  }

  assignReceiptsToBankTransfer(transferId: string, receiptIds: string[]) {
    this.bankTransfers.update((transfers) =>
      transfers.map((transfer) =>
        transfer.id === transferId
          ? {
              ...transfer,
              matchedReceiptIds: receiptIds,
              status: receiptIds.length ? 'Zugeordnet' : 'Unklar'
            }
          : transfer
      )
    );
  }

  markBankTransferStatus(transferId: string, status: BankTransferStatus) {
    this.bankTransfers.update((transfers) =>
      transfers.map((transfer) =>
        transfer.id === transferId
          ? {
              ...transfer,
              status,
              matchedReceiptIds: status === 'Umbuchung' ? [] : transfer.matchedReceiptIds
            }
          : transfer
      )
    );
  }

  resetReceiptSubmission() {
    this.receiptStepIndex.set(0);
    this.receiptDraft.set({
      fileName: '',
      vendor: '',
      amount: 0,
      receiptDate: '2026-07-05',
      budgetId: budgets[0]?.id ?? '',
      purpose: budgets[0]?.purposes[0] ?? '',
      note: ''
    });
  }

  createDonationIntent() {
    const amount = this.donationAmount();
    const purpose = this.donationPurpose();
    this.donationIntent.set({
      purpose,
      amount,
      donorName: 'Lea Beispiel',
      receiptRequested: true,
      reference: `SP-${purpose.slice(0, 3).toUpperCase()}-${amount}-0426`,
      status: 'Wartet auf Zahlung'
    });
  }

  confirmDonationCase(id: string) {
    this.donationCases.update((cases) =>
      cases.map((item) =>
        item.id === id ? { ...item, status: 'Durch Spendenverantwortliche bestatigt' } : item
      )
    );
  }

  selectDonation(id: string) {
    this.selectedDonationId.set(id);
  }

  updateSelectedDonation(patch: Partial<DonationAdminDemo>) {
    const selected = this.selectedDonation();
    if (!selected) {
      return;
    }
    this.donationAdminRows.update((rows) =>
      rows.map((row) => (row.id === selected.id ? { ...row, ...patch } : row))
    );
  }

  createDonationReceipt(mode: 'Einzelbescheinigung' | 'Jahresbescheinigung') {
    const selected = this.selectedDonation();
    if (!selected) {
      return;
    }
    const id = `ZWB-2026-${String(this.donationReceipts().length + 9).padStart(4, '0')}`;
    this.donationReceipts.update((receipts) => [
      {
        id,
        donorName: selected.donorName,
        donationIds: [selected.id],
        amount: selected.amount,
        mode,
        status: 'Erstellt',
        createdAt: '2026-07-05'
      },
      ...receipts
    ]);
    this.updateSelectedDonation({ status: 'Bescheinigt' });
  }

  resetDonations() {
    this.donationAmount.set(120);
    this.donationPurpose.set('Jugendarbeit');
    this.donationIntent.set(null);
    this.donationCases.set(donationCases);
    this.donationAdminRows.set(donationAdminRows);
    this.selectedDonationId.set(donationAdminRows[0]?.id ?? '');
    this.donationReceipts.set(donationReceipts);
    this.resetDonorFlow();
  }

  nextDonorFlowStep() {
    this.donorFlowStepIndex.update((step) => Math.min(step + 1, 4));
  }

  previousDonorFlowStep() {
    this.donorFlowStepIndex.update((step) => Math.max(step - 1, 0));
  }

  resetDonorFlow() {
    this.donorFlowStepIndex.set(0);
    this.donorWantsReceipt.set(null);
    this.donorName.set('');
    this.donorAddress.set('');
    this.donorPhone.set('');
    this.donorPaymentMethod.set(null);
  }

  addAssociationAudit(reason: string) {
    const cleanReason = reason.trim() || 'Prüfung Monatsabschluss';
    this.auditEvents.update((events) => [
      {
        id: `AUD-${1000 + events.length + 1}`,
        actor: 'Vereinigung: Finanzen',
        action: 'Detailzugriff geöffnet',
        reason: cleanReason,
        target: 'Freikirche Nordstadt',
        time: 'Jetzt'
      },
      ...events
    ]);
  }

  resetAll() {
    this.resetExpense();
    this.selectBudget(budgets[0]?.id ?? '');
    this.budgetTransactions.set(budgetTransactions);
    this.resetReceiptSubmission();
    this.submittedReceipts.set(submittedReceipts);
    this.bankTransfers.set(bankTransfers);
    this.bankLastSync.set('05.07.2026 09:12');
    this.resetDonations();
    this.auditEvents.set([
      {
        id: 'AUD-1001',
        actor: 'System',
        action: 'Regel-Template geladen',
        reason: 'Standardprozess',
        target: 'Freikirche Nordstadt',
        time: '09:10'
      }
    ]);
  }

  private syncExpenseStatus() {
    const step = this.expenseStepIndex();
    const statuses = [
      'Eingereicht',
      'Beleg gesichert',
      'OCR geprüft',
      'Budget geprüft',
      'Zweck verteilt',
      'Freigegeben',
      'Zahlung vorbereitet',
      'Export bereit'
    ];
    this.expense.update((expense) => ({ ...expense, status: statuses[step] ?? expense.status }));
  }
}
