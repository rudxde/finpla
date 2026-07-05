import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideFilePlus2 } from '@lucide/angular';
import { DemoStateService } from '../../demo-state.service';
import { ReceiptSubmissionStatus, StatusTone } from '../../demo.models';
import { StatusBadgeComponent } from '../../shared/status-badge.component';

@Component({
  selector: 'app-receipt-submission',
  imports: [RouterLink, StatusBadgeComponent, LucideFilePlus2],
  template: `
    <section class="space-y-5">
      <div class="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wide text-teal-700">Gemeinde</p>
          <h2 class="mt-2 text-3xl font-semibold text-slate-950">Meine Belege</h2>
          <p class="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Übersicht deiner eingereichten Belege und ob sie schon ausgezahlt wurden.
          </p>
        </div>
        <a
          class="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
          routerLink="/gemeinde/belege/neu"
        >
          <svg lucideFilePlus2 size="16"></svg>
          Neuer Beleg
        </a>
      </div>

      <div class="grid gap-4 sm:grid-cols-3">
        <section class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <p class="text-sm text-slate-500">Eingereicht</p>
          <p class="mt-2 text-2xl font-semibold text-slate-950">{{ state.submittedReceipts().length }}</p>
        </section>
        <section class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <p class="text-sm text-slate-500">Auszahlung offen</p>
          <p class="mt-2 text-2xl font-semibold text-amber-700">{{ openPayoutCount() }}</p>
        </section>
        <section class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <p class="text-sm text-slate-500">Ausgezahlt</p>
          <p class="mt-2 text-2xl font-semibold text-emerald-700">{{ paidOutCount() }}</p>
        </section>
      </div>

      <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
        <div class="border-b border-slate-200 px-5 py-4">
          <h3 class="font-semibold text-slate-950">Belege</h3>
          <p class="mt-1 text-sm text-slate-500">Status und Auszahlung deiner Einreichungen</p>
        </div>

        <div class="overflow-x-auto">
          <table class="min-w-[48rem] w-full text-left text-sm">
            <thead class="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th class="px-4 py-3">Beleg</th>
                <th class="px-4 py-3">Budget</th>
                <th class="px-4 py-3 text-right">Betrag</th>
                <th class="px-4 py-3">Status</th>
                <th class="px-4 py-3">Auszahlung</th>
              </tr>
            </thead>
            <tbody>
              @for (item of state.submittedReceipts(); track item.id) {
                <tr class="border-t border-slate-200 hover:bg-slate-50">
                  <td class="px-4 py-3">
                    <p class="font-semibold text-slate-950">{{ item.vendor }}</p>
                    <p class="mt-1 text-xs text-slate-500">{{ item.id }} · {{ item.fileName }}</p>
                  </td>
                  <td class="px-4 py-3">
                    <p class="font-medium text-slate-950">{{ budgetName(item.budgetId) }}</p>
                    <p class="mt-1 text-xs text-slate-500">durch Kasse geprüft</p>
                  </td>
                  <td class="px-4 py-3 text-right font-semibold text-slate-950">
                    {{ formatCurrency(item.amount) }}
                  </td>
                  <td class="px-4 py-3">
                    <app-status-badge [label]="item.status" [tone]="receiptStatusTone(item.status)" />
                  </td>
                  <td class="px-4 py-3">
                    <app-status-badge [label]="item.payoutStatus" [tone]="payoutTone(item.payoutStatus)" />
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </section>
    </section>
  `
})
export class ReceiptSubmissionComponent {
  readonly state = inject(DemoStateService);

  readonly openPayoutCount = computed(
    () => this.state.submittedReceipts().filter((item) => item.payoutStatus !== 'Ausgezahlt').length
  );
  readonly paidOutCount = computed(
    () => this.state.submittedReceipts().filter((item) => item.payoutStatus === 'Ausgezahlt').length
  );

  private readonly euroFormatter = new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR'
  });

  budgetName(id: string) {
    return this.state.budgets().find((budget) => budget.id === id)?.name ?? id;
  }

  formatCurrency(value: number) {
    return this.euroFormatter.format(value || 0);
  }

  receiptStatusTone(status: ReceiptSubmissionStatus): StatusTone {
    switch (status) {
      case 'Freigegeben':
        return 'success';
      case 'In Prüfung':
        return 'warning';
      case 'Eingereicht':
        return 'info';
      default:
        return 'neutral';
    }
  }

  payoutTone(status: string): StatusTone {
    switch (status) {
      case 'Ausgezahlt':
        return 'success';
      case 'Vorbereitet':
        return 'info';
      default:
        return 'warning';
    }
  }
}
