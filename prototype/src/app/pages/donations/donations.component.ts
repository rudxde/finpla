import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideClipboardCheck,
  LucideCreditCard,
  LucideExternalLink,
  LucideFileCheck2,
  LucideHandCoins,
  LucideMapPin,
  LucidePhone,
  LucideReceiptText,
  LucideSearch,
  LucideShieldCheck,
  LucideStickyNote,
  LucideUserRound
} from '@lucide/angular';
import {
  type DonationAdminDemo,
  type DonationAdminStatus,
  type DonationConfidence,
  type DonationPaymentMethod,
  type DonationReceiptDemo,
  type StatusTone
} from '../../demo.models';
import { DemoStateService } from '../../demo-state.service';
import { StatusBadgeComponent } from '../../shared/status-badge.component';

type DonationScreen = 'spenden' | 'bescheinigungen';
type ReceiptFilter = 'Alle' | 'Angefordert' | 'Nicht angefordert';
type ReceiptMode = 'Einzelbescheinigung' | 'Jahresbescheinigung';

@Component({
  selector: 'app-donations',
  imports: [
    RouterLink,
    StatusBadgeComponent,
    LucideClipboardCheck,
    LucideCreditCard,
    LucideExternalLink,
    LucideFileCheck2,
    LucideHandCoins,
    LucideMapPin,
    LucidePhone,
    LucideReceiptText,
    LucideSearch,
    LucideShieldCheck,
    LucideStickyNote,
    LucideUserRound
  ],
  template: `
    <section class="space-y-5">
      <div class="flex flex-col gap-4 border-b border-slate-200 pb-5 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wide text-teal-700">Spendenverwaltung</p>
          <h2 class="mt-1 text-2xl font-semibold text-slate-950">Spenden für Verantwortliche</h2>
          <p class="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
            Zahlungseingänge zuordnen, Spenderdaten klären und Bescheinigungen vorbereiten.
          </p>
        </div>

        <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div class="grid overflow-hidden rounded-lg border border-slate-200 bg-white p-1 shadow-sm sm:grid-cols-2">
            <button
              class="focus-ring inline-flex h-10 items-center justify-center gap-2 rounded-md px-3 text-sm font-semibold transition"
              type="button"
              [class.bg-slate-950]="activeScreen() === 'spenden'"
              [class.text-white]="activeScreen() === 'spenden'"
              [class.text-slate-600]="activeScreen() !== 'spenden'"
              [class.hover:bg-slate-100]="activeScreen() !== 'spenden'"
              (click)="selectScreen('spenden')"
            >
              <svg lucideHandCoins size="16"></svg>
              Spenden
            </button>
            <button
              class="focus-ring inline-flex h-10 items-center justify-center gap-2 rounded-md px-3 text-sm font-semibold transition"
              type="button"
              [class.bg-slate-950]="activeScreen() === 'bescheinigungen'"
              [class.text-white]="activeScreen() === 'bescheinigungen'"
              [class.text-slate-600]="activeScreen() !== 'bescheinigungen'"
              [class.hover:bg-slate-100]="activeScreen() !== 'bescheinigungen'"
              (click)="selectScreen('bescheinigungen')"
            >
              <svg lucideReceiptText size="16"></svg>
              Spendenbescheinigungen
            </button>
          </div>

          <a
            class="focus-ring inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
            routerLink="/spenden/geben"
          >
            <svg lucideExternalLink size="16"></svg>
            Spendenformular
          </a>
        </div>
      </div>

      <div class="grid gap-3 md:grid-cols-4">
        @for (metric of donationMetrics(); track metric.label) {
          <article class="rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <div class="flex items-start justify-between gap-3">
              <div>
                <p class="text-xs font-medium uppercase tracking-wide text-slate-500">{{ metric.label }}</p>
                <p class="mt-1 text-xl font-semibold text-slate-950">{{ metric.value }}</p>
              </div>
              <app-status-badge [label]="metric.badge" [tone]="metric.tone" />
            </div>
          </article>
        }
      </div>

      @if (activeScreen() === 'spenden') {
        <div class="grid gap-5 xl:grid-cols-[minmax(0,1fr)_390px]">
          <section class="min-w-0 rounded-lg border border-slate-200 bg-white shadow-sm">
            <div class="grid gap-3 border-b border-slate-200 p-4 lg:grid-cols-[minmax(260px,1fr)_170px_190px_180px]">
              <label class="relative">
                <span class="sr-only">Suche</span>
                <svg
                  lucideSearch
                  class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size="17"
                ></svg>
                <input
                  class="focus-ring h-10 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm text-slate-950 shadow-sm"
                  placeholder="Suche nach Spender, Absender, Zweck, ID"
                  type="search"
                  [value]="searchQuery()"
                  (input)="searchQuery.set($any($event.target).value)"
                />
              </label>

              <label>
                <span class="sr-only">Status</span>
                <select
                  class="focus-ring h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 shadow-sm"
                  [value]="statusFilter()"
                  (change)="setStatusFilter($any($event.target).value)"
                >
                  @for (status of statusFilters; track status) {
                    <option [value]="status">{{ status }}</option>
                  }
                </select>
              </label>

              <label>
                <span class="sr-only">Spendenbescheinigung</span>
                <select
                  class="focus-ring h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 shadow-sm"
                  [value]="receiptFilter()"
                  (change)="setReceiptFilter($any($event.target).value)"
                >
                  @for (filter of receiptFilters; track filter) {
                    <option [value]="filter">{{ filter }}</option>
                  }
                </select>
              </label>

              <label>
                <span class="sr-only">Zweck</span>
                <select
                  class="focus-ring h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 shadow-sm"
                  [value]="purposeFilter()"
                  (change)="purposeFilter.set($any($event.target).value)"
                >
                  @for (purpose of purposeFilters(); track purpose) {
                    <option [value]="purpose">{{ purpose }}</option>
                  }
                </select>
              </label>
            </div>

            <div class="overflow-x-auto">
              <table class="min-w-[1100px] w-full divide-y divide-slate-200 text-left text-sm">
                <thead class="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th class="px-4 py-3">Spender / Absender</th>
                    <th class="px-3 py-3">Betrag</th>
                    <th class="px-3 py-3">Zahlart</th>
                    <th class="px-3 py-3">Erkannt</th>
                    <th class="px-3 py-3">Zweck</th>
                    <th class="px-3 py-3">Sicherheit</th>
                    <th class="px-3 py-3">Bescheinigung</th>
                    <th class="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 bg-white">
                  @for (row of filteredDonations(); track row.id) {
                    <tr
                      class="cursor-pointer transition hover:bg-slate-50"
                      [class.bg-teal-50]="isSelected(row)"
                      [class.hover:bg-teal-50]="isSelected(row)"
                      (click)="selectDonation(row.id)"
                    >
                      <td class="px-4 py-3 align-top">
                        <div class="flex min-w-0 items-start gap-3">
                          <span
                            class="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-600"
                          >
                            <svg lucideUserRound size="16"></svg>
                          </span>
                          <div class="min-w-0">
                            <p class="truncate font-semibold text-slate-950">{{ row.donorName }}</p>
                            <p class="mt-0.5 truncate text-xs text-slate-500">{{ row.sender }}</p>
                            <p class="mt-1 text-xs font-medium text-slate-400">{{ row.id }} · {{ formatDate(row.date) }}</p>
                          </div>
                        </div>
                      </td>
                      <td class="px-3 py-3 align-top font-semibold text-slate-950">
                        {{ formatCurrency(row.amount) }}
                      </td>
                      <td class="px-3 py-3 align-top text-slate-700">
                        <span class="inline-flex items-center gap-1.5">
                          <svg lucideCreditCard class="text-slate-400" size="15"></svg>
                          {{ paymentLabel(row.paymentMethod) }}
                        </span>
                      </td>
                      <td class="px-3 py-3 align-top text-slate-700">{{ row.detectedPurpose }}</td>
                      <td class="px-3 py-3 align-top font-medium text-slate-950">{{ row.selectedPurpose }}</td>
                      <td class="px-3 py-3 align-top">
                        <app-status-badge [label]="row.confidence" [tone]="confidenceTone(row.confidence)" />
                      </td>
                      <td class="px-3 py-3 align-top">
                        <app-status-badge
                          [label]="row.receiptRequested ? 'Angefordert' : 'Nein'"
                          [tone]="row.receiptRequested ? 'info' : 'neutral'"
                        />
                      </td>
                      <td class="px-4 py-3 align-top">
                        <app-status-badge [label]="row.status" [tone]="adminStatusTone(row.status)" />
                      </td>
                    </tr>
                  } @empty {
                    <tr>
                      <td class="px-4 py-10 text-center text-sm text-slate-500" colspan="8">
                        Keine Spenden für diese Filter.
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </section>

          <aside class="rounded-lg border border-slate-200 bg-white shadow-sm">
            @if (state.selectedDonation(); as selected) {
              <div class="border-b border-slate-200 p-4">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <p class="text-xs font-medium uppercase tracking-wide text-slate-500">Auswahl</p>
                    <h3 class="mt-1 text-lg font-semibold text-slate-950">{{ selected.donorName }}</h3>
                    <p class="mt-1 text-sm text-slate-500">{{ selected.id }}</p>
                  </div>
                  <app-status-badge
                    [label]="receiptEligibilityLabel(selected)"
                    [tone]="receiptEligibilityTone(selected)"
                  />
                </div>
              </div>

              <div class="space-y-5 p-4">
                <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                  <label>
                    <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Zweck</span>
                    <select
                      class="focus-ring mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-950 shadow-sm"
                      [value]="selected.selectedPurpose"
                      (change)="updateDonation({ selectedPurpose: $any($event.target).value })"
                    >
                      @for (purpose of purposeOptions(); track purpose) {
                        <option [value]="purpose">{{ purpose }}</option>
                      }
                    </select>
                  </label>

                  <label>
                    <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Status</span>
                    <select
                      class="focus-ring mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-950 shadow-sm"
                      [value]="selected.status"
                      (change)="updateDonationStatus($any($event.target).value)"
                    >
                      @for (status of adminStatusOptions; track status) {
                        <option [value]="status">{{ status }}</option>
                      }
                    </select>
                  </label>
                </div>

                <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                  <label>
                    <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Spender</span>
                    <input
                      class="focus-ring mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 shadow-sm"
                      [value]="selected.donorName"
                      (input)="updateDonation({ donorName: $any($event.target).value })"
                    />
                  </label>

                  <label>
                    <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Absender</span>
                    <input
                      class="focus-ring mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 shadow-sm"
                      [value]="selected.sender"
                      (input)="updateDonation({ sender: $any($event.target).value })"
                    />
                  </label>

                  <label>
                    <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Adresse</span>
                    <div class="relative mt-1">
                      <svg
                        lucideMapPin
                        class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        size="16"
                      ></svg>
                      <input
                        class="focus-ring h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-950 shadow-sm"
                        [value]="selected.address"
                        (input)="updateDonation({ address: $any($event.target).value })"
                      />
                    </div>
                  </label>

                  <label>
                    <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Telefon</span>
                    <div class="relative mt-1">
                      <svg
                        lucidePhone
                        class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        size="16"
                      ></svg>
                      <input
                        class="focus-ring h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-950 shadow-sm"
                        [value]="selected.phone"
                        (input)="updateDonation({ phone: $any($event.target).value })"
                      />
                    </div>
                  </label>
                </div>

                <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                  <label>
                    <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Sicherheit</span>
                    <select
                      class="focus-ring mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-950 shadow-sm"
                      [value]="selected.confidence"
                      (change)="updateDonationConfidence($any($event.target).value)"
                    >
                      @for (confidence of confidenceOptions; track confidence) {
                        <option [value]="confidence">{{ confidence }}</option>
                      }
                    </select>
                  </label>

                  <label
                    class="flex min-h-10 items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"
                  >
                    <span class="text-sm font-medium text-slate-700">Bescheinigung angefordert</span>
                    <input
                      class="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-700"
                      type="checkbox"
                      [checked]="selected.receiptRequested"
                      (change)="updateDonation({ receiptRequested: $any($event.target).checked })"
                    />
                  </label>
                </div>

                <div class="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div class="flex items-start gap-2">
                    <svg lucideShieldCheck class="mt-0.5 shrink-0 text-slate-500" size="17"></svg>
                    <div class="min-w-0">
                      <p class="text-sm font-semibold text-slate-950">Bescheinigungsstatus</p>
                      <p class="mt-1 text-sm leading-5 text-slate-600">{{ receiptEligibilityDetail(selected) }}</p>
                    </div>
                  </div>
                </div>

                <label>
                  <span class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <svg lucideStickyNote size="15"></svg>
                    Notiz
                  </span>
                  <textarea
                    class="focus-ring mt-1 min-h-24 w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm leading-6 text-slate-950 shadow-sm"
                    [value]="selected.note"
                    (input)="updateDonation({ note: $any($event.target).value })"
                  ></textarea>
                </label>
              </div>
            }
          </aside>
        </div>
      } @else {
        <div class="grid gap-5 xl:grid-cols-[minmax(330px,0.85fr)_minmax(0,1fr)_360px]">
          <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
            <div class="flex items-center justify-between gap-3 border-b border-slate-200 p-4">
              <div>
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Fällige Spenden</p>
                <h3 class="mt-1 text-lg font-semibold text-slate-950">Bescheinigungsfaehig</h3>
              </div>
              <app-status-badge [label]="eligibleDonations().length + ' offen'" tone="info" />
            </div>

            <div class="divide-y divide-slate-100">
              @for (row of eligibleDonations(); track row.id) {
                <button
                  class="focus-ring flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition hover:bg-slate-50"
                  type="button"
                  [class.bg-teal-50]="isSelected(row)"
                  (click)="selectDonation(row.id)"
                >
                  <span class="min-w-0">
                    <span class="block truncate text-sm font-semibold text-slate-950">{{ row.donorName }}</span>
                    <span class="mt-1 block text-xs text-slate-500">
                      {{ row.id }} · {{ formatDate(row.date) }} · {{ row.selectedPurpose }}
                    </span>
                  </span>
                  <span class="shrink-0 text-sm font-semibold text-slate-950">{{ formatCurrency(row.amount) }}</span>
                </button>
              } @empty {
                <div class="px-4 py-10 text-center text-sm text-slate-500">
                  Keine offenen Bescheinigungen.
                </div>
              }
            </div>
          </section>

          <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
            <div class="border-b border-slate-200 p-4">
              <div class="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Vorschau</p>
                  <h3 class="mt-1 text-lg font-semibold text-slate-950">
                    {{ state.selectedDonation().donorName }}
                  </h3>
                </div>

                <div class="grid overflow-hidden rounded-lg border border-slate-200 bg-white p-1 shadow-sm sm:grid-cols-2">
                  @for (mode of receiptModes; track mode) {
                    <button
                      class="focus-ring h-9 rounded-md px-3 text-sm font-semibold transition"
                      type="button"
                      [class.bg-slate-950]="receiptMode() === mode"
                      [class.text-white]="receiptMode() === mode"
                      [class.text-slate-600]="receiptMode() !== mode"
                      [class.hover:bg-slate-100]="receiptMode() !== mode"
                      (click)="receiptMode.set(mode)"
                    >
                      {{ modeShortLabel(mode) }}
                    </button>
                  }
                </div>
              </div>
            </div>

            @if (state.selectedDonation(); as selected) {
              <div class="grid gap-5 p-4 lg:grid-cols-[minmax(0,1fr)_250px]">
                <div class="rounded-lg border border-slate-200 p-4">
                  <div class="flex items-start justify-between gap-3">
                    <div>
                      <p class="text-sm font-semibold text-slate-950">
                        {{ receiptMode() }}
                      </p>
                      <p class="mt-1 text-sm text-slate-500">Freikirche Nordstadt · Steuerjahr 2026</p>
                    </div>
                    <svg lucideFileCheck2 class="text-teal-700" size="22"></svg>
                  </div>

                  <dl class="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt class="text-slate-500">Spender</dt>
                      <dd class="mt-1 font-semibold text-slate-950">{{ selected.donorName }}</dd>
                    </div>
                    <div>
                      <dt class="text-slate-500">Adresse</dt>
                      <dd class="mt-1 font-semibold text-slate-950">{{ selected.address || 'Fehlt' }}</dd>
                    </div>
                    <div>
                      <dt class="text-slate-500">Spende</dt>
                      <dd class="mt-1 font-semibold text-slate-950">{{ selected.id }}</dd>
                    </div>
                    <div>
                      <dt class="text-slate-500">Datum</dt>
                      <dd class="mt-1 font-semibold text-slate-950">{{ formatDate(selected.date) }}</dd>
                    </div>
                    <div>
                      <dt class="text-slate-500">Zweck</dt>
                      <dd class="mt-1 font-semibold text-slate-950">{{ selected.selectedPurpose }}</dd>
                    </div>
                    <div>
                      <dt class="text-slate-500">Betrag</dt>
                      <dd class="mt-1 font-semibold text-slate-950">{{ formatCurrency(selected.amount) }}</dd>
                    </div>
                  </dl>
                </div>

                <div class="space-y-3">
                  <div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Ergebnis</p>
                    <p class="mt-2 text-2xl font-semibold text-slate-950">{{ formatCurrency(selected.amount) }}</p>
                    <p class="mt-1 text-sm text-slate-600">{{ selected.receiptRequested ? 'Angefordert' : 'Nicht angefordert' }}</p>
                  </div>

                  <button
                    class="focus-ring inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                    type="button"
                    [disabled]="!canCreateReceipt()"
                    (click)="createReceipt()"
                  >
                    <svg lucideClipboardCheck size="17"></svg>
                    Bescheinigung erstellen
                  </button>

                  @if (!canCreateReceipt()) {
                    <div class="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm leading-5 text-amber-900">
                      {{ receiptEligibilityDetail(selected) }}
                    </div>
                  }
                </div>
              </div>
            }
          </section>

          <aside class="rounded-lg border border-slate-200 bg-white shadow-sm">
            <div class="border-b border-slate-200 p-4">
              <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Erstellt</p>
              <h3 class="mt-1 text-lg font-semibold text-slate-950">Bescheinigungen</h3>
            </div>

            <div class="divide-y divide-slate-100">
              @for (receipt of state.donationReceipts(); track receipt.id) {
                <article class="px-4 py-3">
                  <div class="flex items-start justify-between gap-3">
                    <div class="min-w-0">
                      <p class="truncate text-sm font-semibold text-slate-950">{{ receipt.donorName }}</p>
                      <p class="mt-1 text-xs text-slate-500">{{ receipt.id }} · {{ formatDate(receipt.createdAt) }}</p>
                    </div>
                    <app-status-badge [label]="receipt.status" [tone]="receiptTone(receipt)" />
                  </div>
                  <div class="mt-2 flex items-center justify-between gap-3 text-sm">
                    <span class="text-slate-500">{{ modeShortLabel(receipt.mode) }}</span>
                    <span class="font-semibold text-slate-950">{{ formatCurrency(receipt.amount) }}</span>
                  </div>
                </article>
              } @empty {
                <div class="px-4 py-10 text-center text-sm text-slate-500">
                  Noch keine Bescheinigung erstellt.
                </div>
              }
            </div>
          </aside>
        </div>
      }
    </section>
  `
})
export class DonationsComponent {
  readonly state = inject(DemoStateService);

  readonly activeScreen = signal<DonationScreen>('spenden');
  readonly searchQuery = signal('');
  readonly statusFilter = signal<'Alle' | DonationAdminStatus>('Alle');
  readonly receiptFilter = signal<ReceiptFilter>('Alle');
  readonly purposeFilter = signal('Alle');
  readonly receiptMode = signal<ReceiptMode>('Einzelbescheinigung');

  readonly adminStatusOptions: DonationAdminStatus[] = [
    'Neu',
    'Zugeordnet',
    'Klärfall',
    'Bescheinigung offen',
    'Bescheinigt'
  ];
  readonly confidenceOptions: DonationConfidence[] = ['Eindeutig', 'Wahrscheinlich', 'Unklar'];
  readonly receiptFilters: ReceiptFilter[] = ['Alle', 'Angefordert', 'Nicht angefordert'];
  readonly receiptModes: ReceiptMode[] = ['Einzelbescheinigung', 'Jahresbescheinigung'];
  readonly statusFilters: ('Alle' | DonationAdminStatus)[] = ['Alle', ...this.adminStatusOptions];

  readonly purposeOptions = computed(() => {
    const purposes = new Set([
      'Allgemeine Spende',
      'Jugendarbeit',
      'Diakonie',
      'Mission',
      'Bauprojekt',
      ...this.state.donationAdminRows().flatMap((row) => [row.detectedPurpose, row.selectedPurpose])
    ]);

    return [...purposes].filter(Boolean).sort((a, b) => a.localeCompare(b, 'de-DE'));
  });

  readonly purposeFilters = computed(() => ['Alle', ...this.purposeOptions()]);

  readonly filteredDonations = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const status = this.statusFilter();
    const receipt = this.receiptFilter();
    const purpose = this.purposeFilter();

    return this.state.donationAdminRows().filter((row) => {
      const matchesStatus = status === 'Alle' || row.status === status;
      const matchesReceipt =
        receipt === 'Alle' ||
        (receipt === 'Angefordert' && row.receiptRequested) ||
        (receipt === 'Nicht angefordert' && !row.receiptRequested);
      const matchesPurpose =
        purpose === 'Alle' || row.selectedPurpose === purpose || row.detectedPurpose === purpose;
      const matchesQuery =
        !query ||
        [row.id, row.donorName, row.sender, row.detectedPurpose, row.selectedPurpose, row.note]
          .join(' ')
          .toLowerCase()
          .includes(query);

      return matchesStatus && matchesReceipt && matchesPurpose && matchesQuery;
    });
  });

  readonly eligibleDonations = computed(() =>
    this.state.donationAdminRows().filter((row) => this.isReceiptEligible(row))
  );

  readonly canCreateReceipt = computed(() => {
    const selected = this.state.selectedDonation();
    return !!selected && this.isReceiptEligible(selected);
  });

  readonly donationMetrics = computed<
    { label: string; value: string; badge: string; tone: StatusTone }[]
  >(() => {
    const rows = this.state.donationAdminRows();
    const unclear = rows.filter((row) => row.confidence === 'Unklar' || row.status === 'Klärfall');
    const receiptOpen = rows.filter((row) => row.receiptRequested && row.status !== 'Bescheinigt');
    const amount = rows.reduce((sum, row) => sum + row.amount, 0);

    return [
      {
        label: 'Eingang',
        value: this.formatCurrency(amount),
        badge: `${rows.length} Buchungen`,
        tone: 'info'
      },
      {
        label: 'Klärfälle',
        value: `${unclear.length}`,
        badge: unclear.length ? 'Pruefen' : 'Fertig',
        tone: unclear.length ? 'warning' : 'success'
      },
      {
        label: 'Bescheinigung offen',
        value: `${receiptOpen.length}`,
        badge: `${this.eligibleDonations().length} bereit`,
        tone: receiptOpen.length ? 'info' : 'success'
      },
      {
        label: 'Bescheinigt',
        value: `${rows.filter((row) => row.status === 'Bescheinigt').length}`,
        badge: `${this.state.donationReceipts().length} erstellt`,
        tone: 'success'
      }
    ];
  });

  private readonly currencyFormatter = new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0
  });
  private readonly dateFormatter = new Intl.DateTimeFormat('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  selectScreen(screen: DonationScreen) {
    this.activeScreen.set(screen);

    if (screen === 'bescheinigungen') {
      const selected = this.state.selectedDonation();

      if (!selected || !this.isReceiptEligible(selected)) {
        const firstEligible = this.eligibleDonations()[0];

        if (firstEligible) {
          this.state.selectDonation(firstEligible.id);
        }
      }
    }
  }

  selectDonation(id: string) {
    this.state.selectDonation(id);
  }

  updateDonation(patch: Partial<DonationAdminDemo>) {
    this.state.updateSelectedDonation(patch);
  }

  updateDonationStatus(status: string) {
    if (this.adminStatusOptions.includes(status as DonationAdminStatus)) {
      this.state.updateSelectedDonation({ status: status as DonationAdminStatus });
    }
  }

  updateDonationConfidence(confidence: string) {
    if (this.confidenceOptions.includes(confidence as DonationConfidence)) {
      this.state.updateSelectedDonation({ confidence: confidence as DonationConfidence });
    }
  }

  setStatusFilter(status: string) {
    this.statusFilter.set(
      status === 'Alle' || this.adminStatusOptions.includes(status as DonationAdminStatus)
        ? (status as 'Alle' | DonationAdminStatus)
        : 'Alle'
    );
  }

  setReceiptFilter(filter: string) {
    this.receiptFilter.set(this.receiptFilters.includes(filter as ReceiptFilter) ? (filter as ReceiptFilter) : 'Alle');
  }

  createReceipt() {
    if (!this.canCreateReceipt()) {
      return;
    }

    this.state.createDonationReceipt(this.receiptMode());

    const next = this.eligibleDonations()[0];
    if (next) {
      this.state.selectDonation(next.id);
    }
  }

  isSelected(row: DonationAdminDemo) {
    return this.state.selectedDonationId() === row.id;
  }

  isReceiptEligible(row: DonationAdminDemo) {
    return (
      row.receiptRequested &&
      row.status !== 'Bescheinigt' &&
      row.donorName.trim().length > 0 &&
      row.donorName !== 'Unbekannt' &&
      row.address.trim().length > 0
    );
  }

  receiptEligibilityLabel(row: DonationAdminDemo) {
    return this.isReceiptEligible(row) ? 'Berechtigt' : 'Nicht bereit';
  }

  receiptEligibilityDetail(row: DonationAdminDemo) {
    if (this.isReceiptEligible(row)) {
      return 'Spender, Adresse und Anforderung sind vorhanden.';
    }

    if (row.status === 'Bescheinigt') {
      return 'Diese Spende wurde bereits bescheinigt.';
    }

    if (!row.receiptRequested) {
      return 'Keine Bescheinigung angefordert.';
    }

    if (!row.donorName.trim() || row.donorName === 'Unbekannt') {
      return 'Spendername fehlt.';
    }

    if (!row.address.trim()) {
      return 'Adresse fehlt.';
    }

    return 'Daten prüfen.';
  }

  receiptEligibilityTone(row: DonationAdminDemo): StatusTone {
    return this.isReceiptEligible(row) ? 'success' : row.receiptRequested ? 'warning' : 'neutral';
  }

  confidenceTone(confidence: DonationConfidence): StatusTone {
    switch (confidence) {
      case 'Eindeutig':
        return 'success';
      case 'Wahrscheinlich':
        return 'info';
      default:
        return 'warning';
    }
  }

  adminStatusTone(status: DonationAdminStatus): StatusTone {
    switch (status) {
      case 'Bescheinigt':
      case 'Zugeordnet':
        return 'success';
      case 'Klärfall':
        return 'warning';
      case 'Bescheinigung offen':
        return 'info';
      default:
        return 'neutral';
    }
  }

  receiptTone(receipt: DonationReceiptDemo): StatusTone {
    return receipt.status === 'Erstellt' ? 'success' : receipt.status === 'Korrigiert' ? 'warning' : 'neutral';
  }

  paymentLabel(method: DonationPaymentMethod) {
    return method === 'Überweisung' ? 'Überweisung' : method;
  }

  modeShortLabel(mode: ReceiptMode) {
    return mode === 'Einzelbescheinigung' ? 'Einzel' : 'Jahr';
  }

  formatCurrency(amount: number) {
    return this.currencyFormatter.format(amount);
  }

  formatDate(value: string) {
    return this.dateFormatter.format(new Date(value));
  }
}
