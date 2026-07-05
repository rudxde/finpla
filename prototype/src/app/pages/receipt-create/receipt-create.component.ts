import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft, LucideCheck, LucideFileText, LucideRotateCcw, LucideUpload } from '@lucide/angular';
import { DemoStateService } from '../../demo-state.service';
import { ReceiptSubmissionDraft } from '../../demo.models';

@Component({
  selector: 'app-receipt-create',
  imports: [FormsModule, RouterLink, LucideArrowLeft, LucideCheck, LucideFileText, LucideRotateCcw, LucideUpload],
  template: `
    <section class="space-y-5">
      <div class="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <a
            class="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-teal-700"
            routerLink="/gemeinde/belege"
          >
            <svg lucideArrowLeft size="16"></svg>
            Zur Belegübersicht
          </a>
          <h2 class="mt-3 text-3xl font-semibold text-slate-950">Neuen Beleg einreichen</h2>
          <p class="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Demo-Beleg laden, erkannte Daten prüfen, Budget wählen und einreichen.
          </p>
        </div>
        <button
          class="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
          type="button"
          (click)="state.resetReceiptSubmission()"
        >
          <svg lucideRotateCcw size="16"></svg>
          Zurücksetzen
        </button>
      </div>

      <div class="grid gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="border-b border-slate-200 px-5 py-4">
            <h3 class="font-semibold text-slate-950">Belegdaten</h3>
            <p class="mt-1 text-sm text-slate-500">Der Demo-Upload füllt die Felder automatisch.</p>
          </div>

          <div class="space-y-5 p-5">
            <div class="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-5">
              <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div class="flex items-center gap-3">
                  <span class="grid h-11 w-11 place-items-center rounded-lg bg-white text-slate-500 shadow-sm">
                    <svg lucideFileText size="22"></svg>
                  </span>
                  <div>
                    <p class="font-semibold text-slate-950">
                      {{ draft().fileName || 'Noch keine Datei' }}
                    </p>
                    <p class="mt-1 text-sm text-slate-600">
                      {{ draft().fileName ? 'Daten wurden erkannt' : 'PDF, Foto oder Scan' }}
                    </p>
                  </div>
                </div>
                <button
                  class="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
                  type="button"
                  (click)="state.simulateReceiptUpload()"
                >
                  <svg lucideUpload size="16"></svg>
                  Demo-Beleg laden
                </button>
              </div>
            </div>

            <div class="grid gap-4 md:grid-cols-2">
              <label class="block">
                <span class="text-sm font-medium text-slate-700">Händler</span>
                <input
                  class="focus-ring mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 shadow-sm"
                  type="text"
                  [ngModel]="draft().vendor"
                  (ngModelChange)="updateDraft('vendor', $event)"
                />
              </label>
              <label class="block">
                <span class="text-sm font-medium text-slate-700">Betrag</span>
                <input
                  class="focus-ring mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 shadow-sm"
                  min="0"
                  step="0.01"
                  type="number"
                  [ngModel]="draft().amount"
                  (ngModelChange)="updateAmount($event)"
                />
              </label>
              <label class="block">
                <span class="text-sm font-medium text-slate-700">Datum</span>
                <input
                  class="focus-ring mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 shadow-sm"
                  type="date"
                  [ngModel]="draft().receiptDate"
                  (ngModelChange)="updateDraft('receiptDate', $event)"
                />
              </label>
              <label class="block">
                <span class="text-sm font-medium text-slate-700">Budget</span>
                <select
                  class="focus-ring mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 shadow-sm"
                  [ngModel]="draft().budgetId"
                  (ngModelChange)="updateBudget($event)"
                >
                  @for (budget of state.budgets(); track budget.id) {
                    <option [value]="budget.id">{{ budget.name }}</option>
                  }
                </select>
              </label>
              <label class="block">
                <span class="text-sm font-medium text-slate-700">Kurznotiz</span>
                <input
                  class="focus-ring mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 shadow-sm"
                  type="text"
                  [ngModel]="draft().note"
                  (ngModelChange)="updateDraft('note', $event)"
                />
              </label>
            </div>

            <div class="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p class="text-sm text-slate-600">
                Nach dem Einreichen erscheint der Beleg in deiner Übersicht.
              </p>
              <button
                class="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-45"
                type="button"
                [disabled]="!canSubmit()"
                (click)="submitReceipt()"
              >
                <svg lucideCheck size="16"></svg>
                Beleg einreichen
              </button>
            </div>
          </div>
        </section>

        <aside class="space-y-4">
          <section class="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h3 class="font-semibold text-slate-950">Erkannt</h3>
            <dl class="mt-4 space-y-3 text-sm">
              <div class="flex items-center justify-between gap-4">
                <dt class="text-slate-500">Datei</dt>
                <dd class="truncate text-right font-medium text-slate-950">{{ draft().fileName || '-' }}</dd>
              </div>
              <div class="flex items-center justify-between gap-4">
                <dt class="text-slate-500">Händler</dt>
                <dd class="text-right font-medium text-slate-950">{{ draft().vendor || '-' }}</dd>
              </div>
              <div class="flex items-center justify-between gap-4">
                <dt class="text-slate-500">Betrag</dt>
                <dd class="text-right font-medium text-slate-950">{{ formatCurrency(draft().amount) }}</dd>
              </div>
              <div class="flex items-center justify-between gap-4">
                <dt class="text-slate-500">Budget</dt>
                <dd class="text-right font-medium text-slate-950">{{ selectedBudgetName() }}</dd>
              </div>
              <div class="flex items-center justify-between gap-4">
                <dt class="text-slate-500">Interne Zuordnung</dt>
                <dd class="text-right font-medium text-slate-950">Automatisch</dd>
              </div>
            </dl>
          </section>

          <section class="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h3 class="font-semibold text-slate-950">Bereit?</h3>
            <div class="mt-4 space-y-3">
              @for (check of checks(); track check.label) {
                <div class="flex items-start gap-3">
                  <span
                    class="mt-0.5 grid h-5 w-5 place-items-center rounded-full border text-[10px] font-semibold"
                    [class.border-emerald-300]="check.done"
                    [class.bg-emerald-50]="check.done"
                    [class.text-emerald-700]="check.done"
                    [class.border-slate-200]="!check.done"
                    [class.text-slate-400]="!check.done"
                  >
                    {{ check.done ? 'OK' : '.' }}
                  </span>
                  <div>
                    <p class="text-sm font-medium text-slate-950">{{ check.label }}</p>
                    <p class="text-sm text-slate-600">{{ check.detail }}</p>
                  </div>
                </div>
              }
            </div>
          </section>
        </aside>
      </div>
    </section>
  `
})
export class ReceiptCreateComponent {
  readonly state = inject(DemoStateService);

  readonly draft = computed(() => this.state.receiptDraft());
  readonly selectedBudget = computed(
    () =>
      this.state.budgets().find((budget) => budget.id === this.draft().budgetId) ??
      this.state.budgets()[0]
  );
  readonly canSubmit = computed(() => {
    const draft = this.draft();
    return Boolean(
      draft.fileName &&
        draft.vendor &&
        draft.amount > 0 &&
        draft.receiptDate &&
        draft.budgetId &&
        draft.purpose
    );
  });
  readonly checks = computed(() => {
    const draft = this.draft();
    return [
      {
        label: 'Datei vorhanden',
        detail: draft.fileName || 'Demo-Beleg laden',
        done: Boolean(draft.fileName)
      },
      {
        label: 'Daten erkannt',
        detail: draft.vendor ? `${draft.vendor}, ${this.formatCurrency(draft.amount)}` : 'Noch leer',
        done: Boolean(draft.vendor && draft.amount > 0)
      },
      {
        label: 'Budget gesetzt',
        detail: this.selectedBudgetName(),
        done: Boolean(draft.budgetId)
      }
    ];
  });

  private readonly euroFormatter = new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR'
  });

  updateDraft<K extends keyof ReceiptSubmissionDraft>(key: K, value: ReceiptSubmissionDraft[K]) {
    this.state.updateReceiptDraft({ [key]: value } as Partial<ReceiptSubmissionDraft>);
  }

  updateAmount(value: number | string) {
    const amount = typeof value === 'number' ? value : Number(value.replace(',', '.'));
    this.state.updateReceiptDraft({ amount: Number.isFinite(amount) ? amount : 0 });
  }

  updateBudget(budgetId: string) {
    const budget = this.state.budgets().find((item) => item.id === budgetId);
    const currentPurpose = this.draft().purpose;
    this.state.updateReceiptDraft({
      budgetId,
      purpose: budget?.purposes.includes(currentPurpose) ? currentPurpose : (budget?.purposes[0] ?? '')
    });
  }

  submitReceipt() {
    if (!this.canSubmit()) {
      return;
    }
    this.state.submitReceiptDraft();
    this.state.resetReceiptSubmission();
  }

  selectedBudgetName() {
    return this.selectedBudget()?.name ?? '-';
  }

  formatCurrency(value: number) {
    return this.euroFormatter.format(value || 0);
  }
}
