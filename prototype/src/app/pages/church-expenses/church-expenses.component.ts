import { Component, computed, inject, signal } from '@angular/core';
import {
  LucideArrowLeft,
  LucideBanknote,
  LucideCheck,
  LucideChevronRight,
  LucideDownload,
  LucideEye,
  LucideSearch,
  LucideTable2,
  LucideWalletCards,
  LucideX
} from '@lucide/angular';
import { DemoStateService } from '../../demo-state.service';
import {
  BudgetDemo,
  BudgetTransactionDemo,
  BudgetTransactionStatus,
  StatusTone
} from '../../demo.models';
import { StatusBadgeComponent } from '../../shared/status-badge.component';

type ExpenseView = 'budgets' | 'transactions';
type StatusFilter = 'Alle' | BudgetTransactionStatus;

@Component({
  selector: 'app-church-expenses',
  imports: [
    StatusBadgeComponent,
    LucideArrowLeft,
    LucideBanknote,
    LucideCheck,
    LucideChevronRight,
    LucideDownload,
    LucideEye,
    LucideSearch,
    LucideTable2,
    LucideWalletCards,
    LucideX
  ],
  template: `
    <section class="space-y-5">
      <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wide text-teal-700">Gemeinde</p>
          <h2 class="mt-2 text-3xl font-semibold text-slate-950">Ausgaben</h2>
          <p class="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Erst Budget wählen, dann die zugehörigen Vorgänge prüfen. Details öffnen nur bei Bedarf.
          </p>
        </div>

        <div class="inline-grid max-w-md grid-cols-2 rounded-lg border border-slate-200 bg-white p-1 shadow-sm">
          <button
            class="focus-ring rounded-md px-4 py-2 text-sm font-semibold transition"
            type="button"
            [class.bg-slate-950]="activeView() === 'budgets'"
            [class.text-white]="activeView() === 'budgets'"
            [class.text-slate-600]="activeView() !== 'budgets'"
            [class.hover:bg-slate-100]="activeView() !== 'budgets'"
            (click)="showBudgets()"
          >
            Budgets
          </button>
          <button
            class="focus-ring rounded-md px-4 py-2 text-sm font-semibold transition"
            type="button"
            [class.bg-slate-950]="activeView() === 'transactions'"
            [class.text-white]="activeView() === 'transactions'"
            [class.text-slate-600]="activeView() !== 'transactions'"
            [class.hover:bg-slate-100]="activeView() !== 'transactions'"
            (click)="showTransactions()"
          >
            Transaktionen
          </button>
        </div>
      </div>

      @if (activeView() === 'budgets') {
        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
            <div class="flex items-center gap-3">
              <span class="grid h-10 w-10 place-items-center rounded-lg bg-teal-50 text-teal-700">
                <svg lucideWalletCards size="20"></svg>
              </span>
              <div>
                <h3 class="font-semibold text-slate-950">Budgets</h3>
                <p class="text-sm text-slate-500">Verantwortungsbereiche der Gemeinde</p>
              </div>
            </div>
            <p class="hidden text-sm text-slate-500 sm:block">
              {{ state.budgets().length }} aktive Budgets
            </p>
          </div>

          <div class="overflow-x-auto">
            <table class="min-w-[56rem] w-full text-left text-sm">
              <thead class="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th class="px-4 py-3">Budget</th>
                  <th class="px-4 py-3">Verantwortlich</th>
                  <th class="px-4 py-3 text-right">Limit</th>
                  <th class="px-4 py-3 text-right">Verbraucht</th>
                  <th class="px-4 py-3 text-right">Verfügbar</th>
                  <th class="px-4 py-3">Status</th>
                  <th class="px-4 py-3 text-right">Öffnen</th>
                </tr>
              </thead>
              <tbody>
                @for (budget of state.budgets(); track budget.id) {
                  <tr class="border-t border-slate-200 hover:bg-slate-50">
                    <td class="px-4 py-3">
                      <p class="font-semibold text-slate-950">{{ budget.name }}</p>
                      <p class="mt-1 text-xs text-slate-500">{{ budget.period }} · {{ budget.owner }}</p>
                    </td>
                    <td class="px-4 py-3 text-slate-700">{{ budget.responsible }}</td>
                    <td class="px-4 py-3 text-right font-medium text-slate-950">
                      {{ formatCurrency(budget.limit) }}
                    </td>
                    <td class="px-4 py-3 text-right text-slate-700">
                      {{ formatCurrency(budget.used) }}
                    </td>
                    <td class="px-4 py-3 text-right font-semibold text-slate-950">
                      {{ formatCurrency(budget.available) }}
                    </td>
                    <td class="px-4 py-3">
                      <app-status-badge [label]="budget.status" [tone]="budgetTone(budget)" />
                    </td>
                    <td class="px-4 py-3 text-right">
                      <button
                        class="focus-ring inline-flex items-center justify-end gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:text-teal-700"
                        type="button"
                        (click)="openBudget(budget.id)"
                      >
                        Vorgänge
                        <svg lucideChevronRight size="16"></svg>
                      </button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </section>
      } @else {
        @if (selectedBudget(); as budget) {
          <section class="space-y-4">
            <div class="rounded-lg border border-slate-200 bg-white shadow-sm">
              <div class="flex flex-col gap-3 px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
                <div class="flex items-start gap-3">
                  <button
                    class="focus-ring mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50"
                    type="button"
                    (click)="showBudgets()"
                    title="Zurück zu Budgets"
                  >
                    <svg lucideArrowLeft size="17"></svg>
                  </button>
                  <div>
                    <div class="flex flex-wrap items-center gap-2">
                      <h3 class="text-xl font-semibold text-slate-950">{{ budget.name }}</h3>
                      <app-status-badge [label]="budget.status" [tone]="budgetTone(budget)" />
                    </div>
                    <p class="mt-1 text-sm text-slate-600">
                      {{ budget.responsible }} · {{ budget.period }} · {{ budget.purposes.join(', ') }}
                    </p>
                  </div>
                </div>

                <div class="grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 text-sm">
                  <div class="bg-white px-4 py-2">
                    <p class="text-xs font-medium text-slate-500">Limit</p>
                    <p class="mt-1 font-semibold text-slate-950">{{ formatCurrency(budget.limit) }}</p>
                  </div>
                  <div class="bg-white px-4 py-2">
                    <p class="text-xs font-medium text-slate-500">Verbraucht</p>
                    <p class="mt-1 font-semibold text-slate-950">{{ formatCurrency(budget.used) }}</p>
                  </div>
                  <div class="bg-white px-4 py-2">
                    <p class="text-xs font-medium text-slate-500">Verfügbar</p>
                    <p class="mt-1 font-semibold text-slate-950">{{ formatCurrency(budget.available) }}</p>
                  </div>
                </div>
              </div>
            </div>

            <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
              <div class="flex flex-col gap-3 border-b border-slate-200 px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
                <div class="flex items-center gap-3">
                  <span class="grid h-10 w-10 place-items-center rounded-lg bg-slate-50 text-slate-700">
                    <svg lucideTable2 size="19"></svg>
                  </span>
                  <div>
                    <h4 class="font-semibold text-slate-950">Transaktionen</h4>
                    <p class="text-sm text-slate-500">
                      {{ filteredTransactions().length }} Vorgänge
                    </p>
                  </div>
                </div>

                <div class="grid gap-2 sm:grid-cols-[minmax(12rem,1fr)_11rem]">
                  <label class="relative">
                    <span class="sr-only">Suche</span>
                    <svg
                      lucideSearch
                      class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      size="16"
                    ></svg>
                    <input
                      class="focus-ring h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-950 shadow-sm"
                      placeholder="Suchen"
                      type="search"
                      [value]="searchTerm()"
                      (input)="setSearch($any($event.target).value)"
                    />
                  </label>

                  <select
                    class="focus-ring h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-950 shadow-sm"
                    [value]="state.budgetStatusFilter()"
                    (change)="setStatusFilter($any($event.target).value)"
                  >
                    @for (status of statusOptions; track status) {
                      <option [value]="status">{{ status }}</option>
                    }
                  </select>
                </div>
              </div>

              <div class="overflow-x-auto">
                <table class="min-w-[64rem] w-full text-left text-sm">
                  <thead class="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <tr>
                      <th class="px-4 py-3">Vorgang</th>
                      <th class="px-4 py-3">Datum</th>
                      <th class="px-4 py-3">Lieferant</th>
                      <th class="px-4 py-3">Zweck</th>
                      <th class="px-4 py-3 text-right">Betrag</th>
                      <th class="px-4 py-3">Status</th>
                      <th class="px-4 py-3">Auszahlung</th>
                      <th class="px-4 py-3 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (transaction of filteredTransactions(); track transaction.id) {
                      <tr class="border-t border-slate-200 hover:bg-slate-50">
                        <td class="px-4 py-3">
                          <p class="font-semibold text-slate-950">{{ transaction.id }}</p>
                          <p class="mt-1 max-w-56 truncate text-xs text-slate-500">
                            {{ transaction.description }}
                          </p>
                        </td>
                        <td class="whitespace-nowrap px-4 py-3 text-slate-600">
                          {{ formatDate(transaction.date) }}
                        </td>
                        <td class="px-4 py-3">
                          <p class="font-medium text-slate-950">{{ transaction.vendor }}</p>
                          <p class="mt-1 text-xs text-slate-500">{{ transaction.submitter }}</p>
                        </td>
                        <td class="px-4 py-3 text-slate-700">{{ transaction.purpose }}</td>
                        <td class="whitespace-nowrap px-4 py-3 text-right font-semibold text-slate-950">
                          {{ formatCurrency(transaction.amount) }}
                        </td>
                        <td class="px-4 py-3">
                          <app-status-badge
                            [label]="transaction.status"
                            [tone]="transactionTone(transaction.status)"
                          />
                        </td>
                        <td class="px-4 py-3">
                          <app-status-badge
                            [label]="transaction.payoutStatus"
                            [tone]="payoutTone(transaction.payoutStatus)"
                          />
                        </td>
                        <td class="px-4 py-3 text-right">
                          <button
                            class="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:text-teal-700"
                            type="button"
                            (click)="openTransaction(transaction.id)"
                          >
                            <svg lucideEye size="15"></svg>
                            Öffnen
                          </button>
                        </td>
                      </tr>
                    } @empty {
                      <tr class="border-t border-slate-200">
                        <td class="px-4 py-8 text-center text-sm text-slate-500" colspan="8">
                          Keine Transaktionen für diese Filter.
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </section>
          </section>
        }
      }

      @if (selectedTransaction(); as transaction) {
        <div class="fixed inset-0 z-40 bg-slate-950/30 px-4 py-6 backdrop-blur-sm" (click)="closeTransaction()">
          <section
            class="mx-auto flex max-h-full w-full max-w-2xl flex-col rounded-lg border border-slate-200 bg-white shadow-xl"
            (click)="$event.stopPropagation()"
          >
            <div class="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
              <div>
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Vorgang</p>
                <h3 class="mt-1 text-xl font-semibold text-slate-950">{{ transaction.id }}</h3>
                <p class="mt-1 text-sm text-slate-600">{{ transaction.vendor }}</p>
              </div>
              <button
                class="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                type="button"
                (click)="closeTransaction()"
              >
                <svg lucideX size="17"></svg>
              </button>
            </div>

            <div class="overflow-y-auto px-5 py-4">
              <div class="grid gap-3 sm:grid-cols-2">
                <div class="rounded-lg border border-slate-200 p-3">
                  <p class="text-xs font-medium text-slate-500">Betrag</p>
                  <p class="mt-1 text-xl font-semibold text-slate-950">
                    {{ formatCurrency(transaction.amount) }}
                  </p>
                </div>
                <div class="rounded-lg border border-slate-200 p-3">
                  <p class="text-xs font-medium text-slate-500">Status</p>
                  <div class="mt-2">
                    <app-status-badge
                      [label]="transaction.status"
                      [tone]="transactionTone(transaction.status)"
                    />
                  </div>
                </div>
              </div>

              <dl class="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-200 text-sm">
                <div class="grid grid-cols-[9rem_1fr] px-4 py-3">
                  <dt class="text-slate-500">Beschreibung</dt>
                  <dd class="font-medium text-slate-950">{{ transaction.description }}</dd>
                </div>
                <div class="grid grid-cols-[9rem_1fr] px-4 py-3">
                  <dt class="text-slate-500">Einreicher</dt>
                  <dd class="font-medium text-slate-950">{{ transaction.submitter }}</dd>
                </div>
                <div class="grid grid-cols-[9rem_1fr] px-4 py-3">
                  <dt class="text-slate-500">Zweck</dt>
                  <dd class="font-medium text-slate-950">{{ transaction.purpose }}</dd>
                </div>
                <div class="grid grid-cols-[9rem_1fr] px-4 py-3">
                  <dt class="text-slate-500">Beleg</dt>
                  <dd class="font-medium text-slate-950">{{ transaction.receiptFile }}</dd>
                </div>
                <div class="grid grid-cols-[9rem_1fr] px-4 py-3">
                  <dt class="text-slate-500">Auszahlung</dt>
                  <dd class="font-medium text-slate-950">{{ transaction.payoutStatus }}</dd>
                </div>
              </dl>
            </div>

            <div class="flex flex-wrap justify-end gap-2 border-t border-slate-200 px-5 py-4">
              <button
                class="focus-ring inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                type="button"
                (click)="setTransactionStatus(transaction, 'Abgelehnt')"
              >
                Ablehnen
              </button>
              <button
                class="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                type="button"
                (click)="setTransactionStatus(transaction, 'Exportiert')"
              >
                <svg lucideDownload size="16"></svg>
                Exportiert
              </button>
              <button
                class="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                type="button"
                (click)="setTransactionStatus(transaction, 'Ausgezahlt')"
              >
                <svg lucideBanknote size="16"></svg>
                Ausgezahlt
              </button>
              <button
                class="focus-ring inline-flex items-center gap-2 rounded-lg bg-teal-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
                type="button"
                (click)="setTransactionStatus(transaction, 'Freigegeben')"
              >
                <svg lucideCheck size="16"></svg>
                Freigeben
              </button>
            </div>
          </section>
        </div>
      }
    </section>
  `
})
export class ChurchExpensesComponent {
  readonly state = inject(DemoStateService);

  readonly activeView = signal<ExpenseView>('budgets');
  readonly selectedTransactionId = signal<string | null>(null);
  readonly searchTerm = signal('');

  readonly statusOptions: StatusFilter[] = [
    'Alle',
    'Eingereicht',
    'In Prüfung',
    'Freigegeben',
    'Klärfall',
    'Abgelehnt',
    'Ausgezahlt',
    'Exportiert'
  ];

  readonly selectedBudget = computed<BudgetDemo | null>(() => this.state.selectedBudget() ?? null);

  readonly filteredTransactions = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    return this.state.selectedBudgetTransactions().filter((transaction) => {
      if (!search) {
        return true;
      }
      return [
        transaction.id,
        transaction.vendor,
        transaction.submitter,
        transaction.description,
        transaction.purpose
      ]
        .join(' ')
        .toLowerCase()
        .includes(search);
    });
  });

  readonly selectedTransaction = computed<BudgetTransactionDemo | null>(() => {
    const selectedId = this.selectedTransactionId();
    if (!selectedId) {
      return null;
    }
    return this.state.budgetTransactions().find((transaction) => transaction.id === selectedId) ?? null;
  });

  private readonly euroFormatter = new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR'
  });

  showBudgets() {
    this.activeView.set('budgets');
    this.selectedTransactionId.set(null);
  }

  showTransactions() {
    this.activeView.set('transactions');
  }

  openBudget(id: string) {
    this.state.selectBudget(id);
    this.state.setBudgetStatusFilter('Alle');
    this.searchTerm.set('');
    this.selectedTransactionId.set(null);
    this.activeView.set('transactions');
  }

  openTransaction(id: string) {
    this.selectedTransactionId.set(id);
  }

  closeTransaction() {
    this.selectedTransactionId.set(null);
  }

  setSearch(value: string) {
    this.searchTerm.set(value);
  }

  setStatusFilter(status: StatusFilter) {
    this.state.setBudgetStatusFilter(status);
    this.selectedTransactionId.set(null);
  }

  setTransactionStatus(transaction: BudgetTransactionDemo, status: BudgetTransactionStatus) {
    this.state.updateBudgetTransactionStatus(transaction.id, status);
  }

  formatCurrency(value: number) {
    return this.euroFormatter.format(value);
  }

  formatDate(value: string) {
    const [year, month, day] = value.split('-');
    return `${day}.${month}.${year.slice(2)}`;
  }

  budgetTone(budget: BudgetDemo): StatusTone {
    switch (budget.status) {
      case 'Aktiv':
        return 'success';
      case 'Warnung':
        return 'warning';
      default:
        return 'danger';
    }
  }

  transactionTone(status: BudgetTransactionStatus): StatusTone {
    switch (status) {
      case 'Freigegeben':
      case 'Ausgezahlt':
      case 'Exportiert':
        return 'success';
      case 'Klärfall':
      case 'In Prüfung':
        return 'warning';
      case 'Abgelehnt':
        return 'danger';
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
        return 'neutral';
    }
  }
}
