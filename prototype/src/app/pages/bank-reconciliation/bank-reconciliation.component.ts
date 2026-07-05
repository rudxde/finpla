import { Component, computed, inject, signal } from '@angular/core';
import {
  LucideCheck,
  LucideLandmark,
  LucideLink,
  LucideRefreshCw,
  LucideRepeat2,
  LucideX
} from '@lucide/angular';
import { DemoStateService } from '../../demo-state.service';
import { BankTransferDemo, BankTransferStatus, ReceiptSubmissionDemo, StatusTone } from '../../demo.models';
import { StatusBadgeComponent } from '../../shared/status-badge.component';

@Component({
  selector: 'app-bank-reconciliation',
  imports: [
    StatusBadgeComponent,
    LucideCheck,
    LucideLandmark,
    LucideLink,
    LucideRefreshCw,
    LucideRepeat2,
    LucideX
  ],
  template: `
    <section class="space-y-5">
      <div class="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wide text-teal-700">Gemeinde</p>
          <h2 class="mt-2 text-3xl font-semibold text-slate-950">Bankabgleich</h2>
          <p class="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Konto synchronisieren, Ausgänge mit Belegen verbinden oder als Umbuchung markieren.
          </p>
        </div>
        <button
          class="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
          type="button"
          (click)="state.syncBankAccount()"
        >
          <svg lucideRefreshCw size="16"></svg>
          Konto synchronisieren
        </button>
      </div>

      <div class="grid gap-4 sm:grid-cols-4">
        <section class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <p class="text-sm text-slate-500">Letzter Sync</p>
          <p class="mt-2 text-xl font-semibold text-slate-950">{{ state.bankLastSync() }}</p>
        </section>
        <section class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <p class="text-sm text-slate-500">Empfehlungen</p>
          <p class="mt-2 text-2xl font-semibold text-teal-700">{{ recommendationCount() }}</p>
        </section>
        <section class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <p class="text-sm text-slate-500">Zugeordnet</p>
          <p class="mt-2 text-2xl font-semibold text-emerald-700">{{ assignedCount() }}</p>
        </section>
        <section class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <p class="text-sm text-slate-500">Offen</p>
          <p class="mt-2 text-2xl font-semibold text-amber-700">{{ openCount() }}</p>
        </section>
      </div>

      <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
        <div class="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div class="flex items-center gap-3">
            <span class="grid h-10 w-10 place-items-center rounded-lg bg-teal-50 text-teal-700">
              <svg lucideLandmark size="20"></svg>
            </span>
            <div>
              <h3 class="font-semibold text-slate-950">Bankumsätze</h3>
              <p class="mt-1 text-sm text-slate-500">Einfacher Abgleich für Kassenwart</p>
            </div>
          </div>
          <app-status-badge label="Demo-Sync" tone="info" />
        </div>

        <div class="overflow-x-auto">
          <table class="min-w-[72rem] w-full text-left text-sm">
            <thead class="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th class="px-4 py-3">Buchung</th>
                <th class="px-4 py-3">Gegenkonto</th>
                <th class="px-4 py-3 text-right">Betrag</th>
                <th class="px-4 py-3">Status</th>
                <th class="px-4 py-3">Belege</th>
                <th class="px-4 py-3">Empfehlung</th>
                <th class="px-4 py-3 text-right">Aktion</th>
              </tr>
            </thead>
            <tbody>
              @for (transfer of state.bankTransfers(); track transfer.id) {
                <tr class="border-t border-slate-200 hover:bg-slate-50">
                  <td class="px-4 py-3">
                    <p class="font-semibold text-slate-950">{{ transfer.id }}</p>
                    <p class="mt-1 text-xs text-slate-500">
                      {{ formatDate(transfer.bookingDate) }} · {{ transfer.accountName }}
                    </p>
                  </td>
                  <td class="px-4 py-3">
                    <p class="font-medium text-slate-950">{{ transfer.counterparty }}</p>
                    <p class="mt-1 max-w-72 truncate text-xs text-slate-500">{{ transfer.remittance }}</p>
                  </td>
                  <td
                    class="whitespace-nowrap px-4 py-3 text-right font-semibold"
                    [class.text-emerald-700]="transfer.amount > 0"
                    [class.text-slate-950]="transfer.amount <= 0"
                  >
                    {{ formatCurrency(transfer.amount) }}
                  </td>
                  <td class="px-4 py-3">
                    <app-status-badge [label]="transfer.status" [tone]="transferTone(transfer.status)" />
                  </td>
                  <td class="px-4 py-3">
                    @if (transfer.matchedReceiptIds.length) {
                      <div class="flex flex-wrap gap-1">
                        @for (receiptId of transfer.matchedReceiptIds; track receiptId) {
                          <span class="rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
                            {{ receiptId }}
                          </span>
                        }
                      </div>
                    } @else {
                      <span class="text-sm text-slate-500">Noch nicht zugeordnet</span>
                    }
                  </td>
                  <td class="px-4 py-3">
                    @if (transfer.suggestedReceiptIds.length) {
                      <div class="space-y-1">
                        <p class="text-sm font-medium text-slate-950">
                          {{ recommendationLabel(transfer) }}
                        </p>
                        <p class="text-xs text-slate-500">{{ transfer.confidence }}% sicher</p>
                      </div>
                    } @else if (transfer.direction === 'Eingang') {
                      <span class="text-sm text-slate-500">Eingang, kein Beleg erwartet</span>
                    } @else {
                      <span class="text-sm text-slate-500">Keine Empfehlung</span>
                    }
                  </td>
                  <td class="px-4 py-3">
                    <div class="flex justify-end gap-2">
                      @if (transfer.suggestedReceiptIds.length && transfer.status !== 'Zugeordnet') {
                        <button
                          class="focus-ring inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                          type="button"
                          (click)="state.acceptBankRecommendation(transfer.id)"
                        >
                          <svg lucideCheck size="14"></svg>
                          Annehmen
                        </button>
                      }
                      <button
                        class="focus-ring inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-teal-300 hover:text-teal-700"
                        type="button"
                        (click)="openAssignment(transfer)"
                      >
                        <svg lucideLink size="14"></svg>
                        Belege
                      </button>
                      @if (transfer.direction === 'Ausgang') {
                        <button
                          class="focus-ring inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                          type="button"
                          (click)="state.markBankTransferStatus(transfer.id, 'Umbuchung')"
                        >
                          <svg lucideRepeat2 size="14"></svg>
                          Umbuchung
                        </button>
                      }
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </section>

      @if (selectedTransfer(); as transfer) {
        <div class="fixed inset-0 z-40 bg-slate-950/30 px-4 py-6 backdrop-blur-sm" (click)="closeAssignment()">
          <section
            class="mx-auto flex max-h-full w-full max-w-2xl flex-col rounded-lg border border-slate-200 bg-white shadow-xl"
            (click)="$event.stopPropagation()"
          >
            <div class="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
              <div>
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Belege zuordnen</p>
                <h3 class="mt-1 text-xl font-semibold text-slate-950">{{ transfer.counterparty }}</h3>
                <p class="mt-1 text-sm text-slate-600">
                  {{ formatCurrency(transfer.amount) }} · {{ transfer.remittance }}
                </p>
              </div>
              <button
                class="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                type="button"
                (click)="closeAssignment()"
              >
                <svg lucideX size="17"></svg>
              </button>
            </div>

            <div class="overflow-y-auto px-5 py-4">
              <p class="text-sm text-slate-600">
                Wähle einen oder mehrere Belege. Empfehlungen sind markiert.
              </p>

              <div class="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-200">
                @for (receipt of state.submittedReceipts(); track receipt.id) {
                  <label class="flex cursor-pointer items-start gap-3 px-4 py-3 hover:bg-slate-50">
                    <input
                      class="mt-1 h-4 w-4 rounded border-slate-300 text-teal-700"
                      type="checkbox"
                      [checked]="selectedReceiptIds().includes(receipt.id)"
                      (change)="toggleReceipt(receipt.id)"
                    />
                    <span class="min-w-0 flex-1">
                      <span class="flex flex-wrap items-center gap-2">
                        <span class="font-semibold text-slate-950">{{ receipt.vendor }}</span>
                        @if (transfer.suggestedReceiptIds.includes(receipt.id)) {
                          <span class="rounded-full bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-700">
                            Empfehlung
                          </span>
                        }
                      </span>
                      <span class="mt-1 block text-sm text-slate-600">
                        {{ receipt.id }} · {{ receipt.fileName }} · {{ formatCurrency(receipt.amount) }}
                      </span>
                    </span>
                  </label>
                }
              </div>
            </div>

            <div class="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p class="text-sm text-slate-600">
                Ausgewählt: {{ selectedReceiptIds().length }} Beleg(e)
              </p>
              <button
                class="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
                type="button"
                (click)="saveAssignment(transfer.id)"
              >
                <svg lucideCheck size="16"></svg>
                Zuordnung speichern
              </button>
            </div>
          </section>
        </div>
      }
    </section>
  `
})
export class BankReconciliationComponent {
  readonly state = inject(DemoStateService);

  readonly selectedTransferId = signal<string | null>(null);
  readonly selectedReceiptIds = signal<string[]>([]);

  readonly selectedTransfer = computed(() => {
    const id = this.selectedTransferId();
    return this.state.bankTransfers().find((transfer) => transfer.id === id) ?? null;
  });
  readonly recommendationCount = computed(
    () =>
      this.state
        .bankTransfers()
        .filter((transfer) => transfer.suggestedReceiptIds.length && transfer.status !== 'Zugeordnet').length
  );
  readonly assignedCount = computed(
    () => this.state.bankTransfers().filter((transfer) => transfer.status === 'Zugeordnet').length
  );
  readonly openCount = computed(
    () =>
      this.state
        .bankTransfers()
        .filter((transfer) => transfer.status === 'Neu' || transfer.status === 'Unklar').length
  );

  private readonly euroFormatter = new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR'
  });

  openAssignment(transfer: BankTransferDemo) {
    this.selectedTransferId.set(transfer.id);
    this.selectedReceiptIds.set(
      transfer.matchedReceiptIds.length ? transfer.matchedReceiptIds : transfer.suggestedReceiptIds
    );
  }

  closeAssignment() {
    this.selectedTransferId.set(null);
    this.selectedReceiptIds.set([]);
  }

  toggleReceipt(receiptId: string) {
    this.selectedReceiptIds.update((ids) =>
      ids.includes(receiptId) ? ids.filter((id) => id !== receiptId) : [...ids, receiptId]
    );
  }

  saveAssignment(transferId: string) {
    this.state.assignReceiptsToBankTransfer(transferId, this.selectedReceiptIds());
    this.closeAssignment();
  }

  recommendationLabel(transfer: BankTransferDemo) {
    return transfer.suggestedReceiptIds
      .map((id) => this.receiptById(id)?.vendor ?? id)
      .join(', ');
  }

  receiptById(id: string): ReceiptSubmissionDemo | undefined {
    return this.state.submittedReceipts().find((receipt) => receipt.id === id);
  }

  transferTone(status: BankTransferStatus): StatusTone {
    switch (status) {
      case 'Zugeordnet':
      case 'Umbuchung':
        return 'success';
      case 'Empfohlen':
        return 'info';
      case 'Unklar':
        return 'warning';
      default:
        return 'neutral';
    }
  }

  formatCurrency(value: number) {
    return this.euroFormatter.format(value);
  }

  formatDate(value: string) {
    const [year, month, day] = value.split('-');
    return `${day}.${month}.${year}`;
  }
}
