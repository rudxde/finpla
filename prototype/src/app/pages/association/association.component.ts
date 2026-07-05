import { Component, computed, inject, signal } from '@angular/core';
import {
  LucideArrowRight,
  LucideBadgeCheck,
  LucideBuilding2,
  LucideCalendarCheck,
  LucideDownload,
  LucideEye,
  LucideHandCoins,
  LucideLockKeyhole,
  LucideReceiptText,
  LucideShieldCheck,
  LucideTriangleAlert,
  LucideWorkflow
} from '@lucide/angular';
import { associationMetrics, churchOverview } from '../../demo-data';
import { DemoStateService } from '../../demo-state.service';
import { ChurchOverviewDemo, StatusTone } from '../../demo.models';
import { StatusBadgeComponent } from '../../shared/status-badge.component';

type WorkflowBenefit = {
  label: string;
  detail: string;
  icon: 'workflow' | 'privacy' | 'export' | 'oversight';
};

type RiskIndicator = {
  label: string;
  value: string;
  detail: string;
  tone: StatusTone;
};

@Component({
  selector: 'app-association',
  imports: [
    StatusBadgeComponent,
    LucideArrowRight,
    LucideBadgeCheck,
    LucideBuilding2,
    LucideCalendarCheck,
    LucideDownload,
    LucideEye,
    LucideHandCoins,
    LucideLockKeyhole,
    LucideReceiptText,
    LucideShieldCheck,
    LucideTriangleAlert,
    LucideWorkflow
  ],
  template: `
    <section class="space-y-6">
      <div class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div class="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div class="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p class="text-sm font-semibold uppercase tracking-wide text-teal-700">Vereinigung</p>
              <h2 class="mt-2 text-3xl font-semibold text-slate-950">
                Steuerung ohne Spenderdaten-Leck
              </h2>
              <p class="mt-3 max-w-3xl text-base leading-7 text-slate-600">
                Aggregierte Risiken, einheitliche Workflows und exportbereite Monatsabschlüsse
                für alle Gemeinden. Detailzugriffe bleiben begründet und sichtbar in der Prüfspur.
              </p>
            </div>

            <div
              class="grid min-w-0 grid-cols-2 gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm"
            >
              <div>
                <p class="text-slate-500">Spenden gesamt</p>
                <p class="mt-1 text-lg font-semibold text-slate-950">{{ donationAggregate() }}</p>
              </div>
              <div>
                <p class="text-slate-500">Risikoquote</p>
                <p class="mt-1 text-lg font-semibold text-amber-700">{{ riskRate() }}</p>
              </div>
              <div class="col-span-2 border-t border-slate-200 pt-2 text-xs text-slate-500">
                Nur Summen und Klärfälle, keine Spenderlisten auf Vereinigungsebene.
              </div>
            </div>
          </div>

          <div class="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            @for (benefit of benefits; track benefit.label) {
              <div class="rounded-lg border border-slate-200 bg-white p-4">
                <div class="flex items-start gap-3">
                  <span
                    class="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-700"
                  >
                    @switch (benefit.icon) {
                      @case ('workflow') {
                        <svg lucideWorkflow size="19"></svg>
                      }
                      @case ('privacy') {
                        <svg lucideLockKeyhole size="19"></svg>
                      }
                      @case ('export') {
                        <svg lucideDownload size="19"></svg>
                      }
                      @default {
                        <svg lucideShieldCheck size="19"></svg>
                      }
                    }
                  </span>
                  <div>
                    <p class="font-semibold text-slate-950">{{ benefit.label }}</p>
                    <p class="mt-1 text-sm leading-6 text-slate-600">{{ benefit.detail }}</p>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>

        <aside class="rounded-lg border border-slate-200 bg-slate-950 p-5 text-white shadow-sm">
          <div class="flex items-start justify-between gap-3">
            <div>
              <p class="text-sm font-medium text-teal-200">Monatsabschluss</p>
              <p class="mt-2 text-3xl font-semibold">{{ closeProgress() }}</p>
            </div>
            <span class="grid h-11 w-11 place-items-center rounded-lg bg-white/10 text-teal-200">
              <svg lucideCalendarCheck size="22"></svg>
            </span>
          </div>

          <div class="mt-6 space-y-3">
            @for (item of closeStatus(); track item.label) {
              <div class="flex items-center justify-between gap-3 text-sm">
                <span class="text-slate-300">{{ item.label }}</span>
                <span class="font-semibold">{{ item.value }}</span>
              </div>
            }
          </div>

          <div class="mt-6 rounded-lg border border-white/10 bg-white/5 p-4">
            <div class="flex items-start gap-3">
              <svg lucideBadgeCheck class="mt-0.5 text-teal-200" size="18"></svg>
              <p class="text-sm leading-6 text-slate-200">
                Exportpaket bleibt bereit, sobald offene Freigaben und Beleglücken geklärt sind.
              </p>
            </div>
          </div>
        </aside>
      </div>

      <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        @for (metric of metrics; track metric.label) {
          <section class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <p class="text-sm font-medium text-slate-500">{{ metric.label }}</p>
                <p class="mt-2 text-2xl font-semibold text-slate-950">{{ metric.value }}</p>
              </div>
              <span class="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-slate-50 text-slate-700">
                @switch (metric.label) {
                  @case ('Gemeinden im Blick') {
                    <svg lucideBuilding2 size="19"></svg>
                  }
                  @case ('Offene Freigaben') {
                    <svg lucideTriangleAlert size="19"></svg>
                  }
                  @case ('Unklare Spenden') {
                    <svg lucideHandCoins size="19"></svg>
                  }
                  @default {
                    <svg lucideCalendarCheck size="19"></svg>
                  }
                }
              </span>
            </div>
            <div class="mt-3 flex items-center justify-between gap-3">
              <p class="text-sm text-slate-600">{{ metric.detail }}</p>
              <app-status-badge [label]="toneLabel(metric.tone)" [tone]="metric.tone" />
            </div>
          </section>
        }
      </div>

      <div class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="border-b border-slate-200 p-4 sm:p-5">
            <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 class="text-lg font-semibold text-slate-950">Gemeindeüberblick</h3>
                <p class="mt-1 text-sm text-slate-600">
                  Freigaben, Belege, Spendenklärung und Abschlussstatus in einer Sicht.
                </p>
              </div>
              <app-status-badge label="Aggregation" tone="info" />
            </div>
          </div>

          <div class="hidden overflow-x-auto lg:block">
            <table class="min-w-full divide-y divide-slate-200 text-sm">
              <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th class="px-5 py-3">Gemeinde</th>
                  <th class="px-5 py-3">Saldo</th>
                  <th class="px-5 py-3">Freigaben</th>
                  <th class="px-5 py-3">Belege</th>
                  <th class="px-5 py-3">Spenden</th>
                  <th class="px-5 py-3">Abschluss</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                @for (church of churches; track church.name) {
                  <tr class="align-top hover:bg-slate-50/70">
                    <td class="px-5 py-4">
                      <p class="font-medium text-slate-950">{{ church.name }}</p>
                      <p class="mt-1 text-xs text-slate-500">{{ church.city }}</p>
                    </td>
                    <td class="whitespace-nowrap px-5 py-4 font-medium text-slate-900">
                      {{ church.balance }}
                    </td>
                    <td class="px-5 py-4">
                      <span [class]="countClass(church.openApprovals)">
                        {{ church.openApprovals }} offen
                      </span>
                    </td>
                    <td class="px-5 py-4">
                      <span [class]="countClass(church.missingReceipts)">
                        {{ church.missingReceipts }} fehlen
                      </span>
                    </td>
                    <td class="px-5 py-4">
                      <span [class]="countClass(church.unclearDonations)">
                        {{ church.unclearDonations }} unklar
                      </span>
                    </td>
                    <td class="px-5 py-4">
                      <app-status-badge
                        [label]="church.closeStatus"
                        [tone]="closeTone(church.closeStatus)"
                      />
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>

          <div class="grid gap-3 p-4 lg:hidden">
            @for (church of churches; track church.name) {
              <article class="rounded-lg border border-slate-200 p-4">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <h4 class="font-semibold text-slate-950">{{ church.name }}</h4>
                    <p class="mt-1 text-sm text-slate-500">{{ church.city }} · {{ church.balance }}</p>
                  </div>
                  <app-status-badge
                    [label]="church.closeStatus"
                    [tone]="closeTone(church.closeStatus)"
                  />
                </div>
                <div class="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
                  <div class="rounded-lg bg-slate-50 p-2">
                    <p class="font-semibold text-slate-950">{{ church.openApprovals }}</p>
                    <p class="mt-1 text-xs text-slate-500">Freigaben</p>
                  </div>
                  <div class="rounded-lg bg-slate-50 p-2">
                    <p class="font-semibold text-slate-950">{{ church.missingReceipts }}</p>
                    <p class="mt-1 text-xs text-slate-500">Belege</p>
                  </div>
                  <div class="rounded-lg bg-slate-50 p-2">
                    <p class="font-semibold text-slate-950">{{ church.unclearDonations }}</p>
                    <p class="mt-1 text-xs text-slate-500">Spenden</p>
                  </div>
                </div>
              </article>
            }
          </div>
        </section>

        <section class="space-y-4">
          <div class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div class="flex items-start justify-between gap-3">
              <div>
                <h3 class="text-lg font-semibold text-slate-950">Spendenrisiko</h3>
                <p class="mt-1 text-sm text-slate-600">
                  Klärfälle ohne Offenlegung einzelner Spender.
                </p>
              </div>
              <span class="grid h-10 w-10 place-items-center rounded-lg bg-sky-50 text-sky-700">
                <svg lucideHandCoins size="19"></svg>
              </span>
            </div>

            <div class="mt-4 grid gap-3">
              @for (risk of riskIndicators(); track risk.label) {
                <div class="flex items-start justify-between gap-3 rounded-lg border border-slate-200 p-3">
                  <div>
                    <p class="font-medium text-slate-950">{{ risk.label }}</p>
                    <p class="mt-1 text-sm text-slate-600">{{ risk.detail }}</p>
                  </div>
                  <app-status-badge [label]="risk.value" [tone]="risk.tone" />
                </div>
              }
            </div>
          </div>

          <div class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div class="flex items-start gap-3">
              <span class="grid h-10 w-10 place-items-center rounded-lg bg-amber-50 text-amber-700">
                <svg lucideEye size="19"></svg>
              </span>
              <div>
                <h3 class="text-lg font-semibold text-slate-950">Detailzugriff Demo</h3>
                <p class="mt-1 text-sm leading-6 text-slate-600">
                  Zugriff auf Gemeindedetails nur mit Zweckbindung. Der Grund landet sofort in der
                  Prüfspur.
                </p>
              </div>
            </div>

            <label class="mt-4 block text-sm font-medium text-slate-700" for="association-reason">
              Grund für Detailzugriff
            </label>
            <textarea
              id="association-reason"
              class="focus-ring mt-2 min-h-24 w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 placeholder:text-slate-400"
              placeholder="z. B. Monatsabschluss Bremen prüfen"
              [value]="accessReason()"
              (input)="accessReason.set($any($event.target).value)"
            ></textarea>
            @if (showReasonError()) {
              <p class="mt-2 text-sm font-medium text-red-700">Bitte Grund angeben.</p>
            }
            <button
              class="focus-ring mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
              type="button"
              [disabled]="!canOpenDetails()"
              (click)="openDetailAccess()"
            >
              <svg lucideArrowRight size="16"></svg>
              Detailzugriff protokollieren
            </button>
          </div>
        </section>
      </div>

      <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
        <div class="border-b border-slate-200 p-4 sm:p-5">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 class="text-lg font-semibold text-slate-950">Prüfspur</h3>
              <p class="mt-1 text-sm text-slate-600">
                Sichtbar für Aufsicht, Revision und Exportnachweis.
              </p>
            </div>
            <app-status-badge [label]="auditCount()" tone="neutral" />
          </div>
        </div>

        <div class="divide-y divide-slate-100">
          @for (event of state.auditEvents(); track event.id) {
            <article class="grid gap-3 p-4 sm:grid-cols-[7rem_minmax(0,1fr)_12rem] sm:p-5">
              <div class="flex items-center gap-2 text-sm font-medium text-slate-500">
                <svg lucideReceiptText size="16"></svg>
                {{ event.time }}
              </div>
              <div>
                <p class="font-semibold text-slate-950">{{ event.action }}</p>
                <p class="mt-1 text-sm leading-6 text-slate-600">
                  {{ event.reason }} · {{ event.target }}
                </p>
              </div>
              <div class="text-sm text-slate-500 sm:text-right">
                <p>{{ event.actor }}</p>
                <p class="mt-1 font-mono text-xs">{{ event.id }}</p>
              </div>
            </article>
          }
        </div>
      </section>
    </section>
  `
})
export class AssociationComponent {
  readonly state = inject(DemoStateService);
  readonly metrics = associationMetrics.map((metric) =>
    metric.label === 'Offene Freigaben'
      ? { ...metric, detail: '9 älter als 7 Tage' }
      : metric.label === 'Unklare Spenden'
        ? { ...metric, detail: 'Spenderdaten geschützt' }
      : metric
  );
  readonly churches = churchOverview;
  readonly accessReason = signal('');
  readonly reasonTouched = signal(false);

  readonly benefits: WorkflowBenefit[] = [
    {
      label: 'Standard-Workflows',
      detail: 'Freigaben, Belege, Zweckbindung und Abschluss folgen denselben Regeln.',
      icon: 'workflow'
    },
    {
      label: 'Aufsicht mit Abstand',
      detail: 'Vorstand und Vereinigung sehen Risiken, nicht unnötige Einzelfalldaten.',
      icon: 'oversight'
    },
    {
      label: 'Spenderprivatsphäre',
      detail: 'Klärfälle werden gezahlt, ohne Spenderlisten breit zu verteilen.',
      icon: 'privacy'
    },
    {
      label: 'Exportbereit',
      detail: 'SEPA, CSV und Nachweise sind vor Monatsende als Paket prüfbar.',
      icon: 'export'
    }
  ];

  readonly totals = computed(() => {
    const openApprovals = this.sum((church) => church.openApprovals);
    const missingReceipts = this.sum((church) => church.missingReceipts);
    const unclearDonations = this.sum((church) => church.unclearDonations);
    const balance = this.churches.reduce((total, church) => total + this.parseEuro(church.balance), 0);

    return {
      openApprovals,
      missingReceipts,
      unclearDonations,
      balance,
      openRiskItems: openApprovals + missingReceipts + unclearDonations,
      churchCount: this.churches.length,
      closedCount: this.churches.filter((church) => church.closeStatus === 'Abgeschlossen').length,
      riskCount: this.churches.filter((church) => church.closeStatus === 'Risiko').length
    };
  });

  readonly closeProgress = computed(() => {
    const totals = this.totals();
    return `${totals.closedCount}/${totals.churchCount}`;
  });

  readonly closeStatus = computed(() => {
    const totals = this.totals();
    return [
      { label: 'Abgeschlossen', value: String(totals.closedCount) },
      { label: 'Mit Restpunkten', value: String(totals.churchCount - totals.closedCount) },
      { label: 'Kritisches Risiko', value: String(totals.riskCount) }
    ];
  });

  readonly donationAggregate = computed(() => this.formatEuro(this.totals().balance));

  readonly riskRate = computed(() => {
    const totals = this.totals();
    const ratio = totals.openRiskItems / Math.max(totals.churchCount * 10, 1);
    return `${Math.round(ratio * 100)}%`;
  });

  readonly riskIndicators = computed<RiskIndicator[]>(() => {
    const totals = this.totals();
    return [
      {
        label: 'Offene Freigaben',
        value: String(totals.openApprovals),
        detail: 'Entscheidungen blockieren Auszahlung und Abschluss.',
        tone: totals.openApprovals > 5 ? 'warning' : 'success'
      },
      {
        label: 'Fehlende Belege',
        value: String(totals.missingReceipts),
        detail: 'Beleglücken müssen vor Export geschlossen werden.',
        tone: totals.missingReceipts > 0 ? 'warning' : 'success'
      },
      {
        label: 'Unklare Spenden',
        value: String(totals.unclearDonations),
        detail: 'Zweckbindung klären, Spenderdaten lokal halten.',
        tone: totals.unclearDonations > 4 ? 'warning' : 'info'
      }
    ];
  });

  readonly canOpenDetails = computed(() => this.accessReason().trim().length > 0);
  readonly showReasonError = computed(() => this.reasonTouched() && !this.canOpenDetails());
  readonly auditCount = computed(() => `${this.state.auditEvents().length} Ereignisse`);

  openDetailAccess() {
    this.reasonTouched.set(true);
    const reason = this.accessReason().trim();

    if (!reason) {
      return;
    }

    this.state.addAssociationAudit(reason);
    this.accessReason.set('');
    this.reasonTouched.set(false);
  }

  closeTone(status: string): StatusTone {
    if (status === 'Abgeschlossen') {
      return 'success';
    }

    if (status === 'Risiko') {
      return 'danger';
    }

    return 'warning';
  }

  countClass(count: number) {
    const base = 'inline-flex rounded-full px-2.5 py-1 text-xs font-semibold';

    if (count === 0) {
      return `${base} bg-emerald-50 text-emerald-700`;
    }

    if (count >= 4) {
      return `${base} bg-red-50 text-red-700`;
    }

    return `${base} bg-amber-50 text-amber-800`;
  }

  toneLabel(tone: StatusTone) {
    switch (tone) {
      case 'success':
        return 'Gut';
      case 'warning':
        return 'Prüfen';
      case 'danger':
        return 'Risiko';
      case 'info':
        return 'Hinweis';
      default:
        return 'Status';
    }
  }

  private sum(selector: (church: ChurchOverviewDemo) => number) {
    return this.churches.reduce((total, church) => total + selector(church), 0);
  }

  private parseEuro(value: string) {
    return Number(value.replace(/[^\d]/g, ''));
  }

  private formatEuro(value: number) {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0
    }).format(value);
  }
}
