import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideArrowRight,
  LucideBadgeCheck,
  LucideCheckCircle2,
  LucideChurch,
  LucideClock3,
  LucideEye,
  LucideFileCheck2,
  LucideHandCoins,
  LucideLandmark,
  LucideListChecks,
  LucideRoute,
  LucideShieldCheck,
  LucideTimer
} from '@lucide/angular';

type DemoIcon = 'church' | 'donation' | 'association';
type BenefitIcon = 'route' | 'check' | 'shield' | 'file';

interface DemoCard {
  step: string;
  label: string;
  title: string;
  duration: string;
  route: string;
  icon: DemoIcon;
  summary: string;
  proves: string[];
  watch: string[];
  cta: string;
}

interface Benefit {
  icon: BenefitIcon;
  value: string;
  label: string;
  detail: string;
}

interface TalkTrackItem {
  time: string;
  title: string;
  detail: string;
}

@Component({
  selector: 'app-demo-hub',
  imports: [
    RouterLink,
    LucideArrowRight,
    LucideBadgeCheck,
    LucideCheckCircle2,
    LucideChurch,
    LucideClock3,
    LucideEye,
    LucideFileCheck2,
    LucideHandCoins,
    LucideLandmark,
    LucideListChecks,
    LucideRoute,
    LucideShieldCheck,
    LucideTimer
  ],
  template: `
    <section class="space-y-6">
      <div class="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div class="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div class="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide">
            <span class="rounded-full bg-teal-50 px-3 py-1 text-teal-700">Präsentationsstart</span>
            <span class="rounded-full bg-slate-100 px-3 py-1 text-slate-600">8-10 Minuten</span>
          </div>

          <h2 class="mt-4 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Gemeinde -> Spenden -> Vereinigung
          </h2>
          <p class="mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
            Einstieg für Entscheider: erst operative Entlastung in der Gemeinde zeigen, dann
            Spendenzuordnung und Datenschutz erklären, zuletzt Steuerung und Prüfbarkeit auf
            Ebene der Vereinigung einordnen.
          </p>

          <div class="mt-5 flex flex-wrap gap-3">
            <a
              class="focus-ring inline-flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
              routerLink="/gemeinde/ausgaben"
            >
              Vortrag starten
              <svg lucideArrowRight size="16"></svg>
            </a>
            <a
              class="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:text-teal-700"
              routerLink="/spenden"
            >
              Spenden direkt öffnen
              <svg lucideHandCoins size="16"></svg>
            </a>
          </div>
        </div>

        <aside class="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="grid h-10 w-10 place-items-center rounded-lg bg-slate-100 text-slate-700">
              <svg lucideListChecks size="20"></svg>
            </span>
            <div>
              <p class="text-sm font-semibold text-slate-950">Entscheider-Fokus</p>
              <p class="text-xs text-slate-500">Worauf im Durchlauf achten</p>
            </div>
          </div>

          <ul class="mt-4 space-y-3 text-sm text-slate-600">
            <li class="flex gap-2">
              <svg lucideCheckCircle2 class="mt-0.5 shrink-0 text-teal-700" size="16"></svg>
              <span>Klare Aufgaben statt Buchhaltungs-Jargon.</span>
            </li>
            <li class="flex gap-2">
              <svg lucideCheckCircle2 class="mt-0.5 shrink-0 text-teal-700" size="16"></svg>
              <span>Prüfspur sichtbar, ohne Ehrenamt zu überfordern.</span>
            </li>
            <li class="flex gap-2">
              <svg lucideCheckCircle2 class="mt-0.5 shrink-0 text-teal-700" size="16"></svg>
              <span>Datenschutz bei Spendenfällen als Produktlogik.</span>
            </li>
          </ul>
        </aside>
      </div>

      <div class="grid gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 shadow-sm sm:grid-cols-2 xl:grid-cols-4">
        @for (benefit of benefits; track benefit.label) {
          <div class="bg-white p-4">
            <div class="flex items-start gap-3">
              <span class="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-700">
                @switch (benefit.icon) {
                  @case ('route') {
                    <svg lucideRoute size="18"></svg>
                  }
                  @case ('shield') {
                    <svg lucideShieldCheck size="18"></svg>
                  }
                  @case ('file') {
                    <svg lucideFileCheck2 size="18"></svg>
                  }
                  @default {
                    <svg lucideBadgeCheck size="18"></svg>
                  }
                }
              </span>
              <div>
                <p class="text-lg font-semibold text-slate-950">{{ benefit.value }}</p>
                <p class="text-sm font-medium text-slate-700">{{ benefit.label }}</p>
                <p class="mt-1 text-xs leading-5 text-slate-500">{{ benefit.detail }}</p>
              </div>
            </div>
          </div>
        }
      </div>

      <div class="grid gap-4 xl:grid-cols-3">
        @for (card of demoCards; track card.route) {
          <a
            class="group flex min-h-full flex-col rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md focus-ring"
            [routerLink]="card.route"
          >
            <div class="flex items-start justify-between gap-4">
              <div class="flex items-center gap-3">
                <span class="grid h-11 w-11 place-items-center rounded-lg bg-slate-100 text-slate-700">
                  @switch (card.icon) {
                    @case ('church') {
                      <svg lucideChurch size="22"></svg>
                    }
                    @case ('donation') {
                      <svg lucideHandCoins size="22"></svg>
                    }
                    @default {
                      <svg lucideLandmark size="22"></svg>
                    }
                  }
                </span>
                <div>
                  <p class="text-xs font-semibold uppercase tracking-wide text-teal-700">
                    {{ card.step }} · {{ card.label }}
                  </p>
                  <h3 class="mt-1 text-lg font-semibold text-slate-950">{{ card.title }}</h3>
                </div>
              </div>
              <svg
                lucideArrowRight
                class="shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-teal-700"
                size="18"
              ></svg>
            </div>

            <p class="mt-4 text-sm leading-6 text-slate-600">{{ card.summary }}</p>

            <div class="mt-5 grid gap-4 text-sm">
              <div>
                <p class="flex items-center gap-2 font-semibold text-slate-900">
                  <svg lucideBadgeCheck class="text-teal-700" size="16"></svg>
                  Beweist
                </p>
                <ul class="mt-2 space-y-1.5 text-slate-600">
                  @for (item of card.proves; track item) {
                    <li class="flex gap-2">
                      <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500"></span>
                      <span>{{ item }}</span>
                    </li>
                  }
                </ul>
              </div>

              <div>
                <p class="flex items-center gap-2 font-semibold text-slate-900">
                  <svg lucideEye class="text-slate-500" size="16"></svg>
                  Achten auf
                </p>
                <ul class="mt-2 space-y-1.5 text-slate-600">
                  @for (item of card.watch; track item) {
                    <li class="flex gap-2">
                      <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"></span>
                      <span>{{ item }}</span>
                    </li>
                  }
                </ul>
              </div>
            </div>

            <div class="mt-auto pt-5">
              <div class="flex items-center justify-between border-t border-slate-100 pt-4">
                <span class="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <svg lucideClock3 size="14"></svg>
                  {{ card.duration }}
                </span>
                <span class="inline-flex items-center gap-2 text-sm font-semibold text-teal-700">
                  {{ card.cta }}
                  <svg lucideArrowRight size="15"></svg>
                </span>
              </div>
            </div>
          </a>
        }
      </div>

      <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5">
          <div>
            <p class="text-sm font-semibold uppercase tracking-wide text-teal-700">Sprechspur</p>
            <h3 class="mt-1 text-xl font-semibold text-slate-950">Vorschlag für 8-10 Minuten</h3>
          </div>
          <span class="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700">
            <svg lucideTimer size="16"></svg>
            Kompakt durchführbar
          </span>
        </div>

        <ol class="divide-y divide-slate-200">
          @for (item of talkTrack; track item.time; let index = $index) {
            <li class="grid gap-3 p-5 sm:grid-cols-[8rem_minmax(0,1fr)]">
              <div class="flex items-center gap-3 sm:block">
                <span class="grid h-8 w-8 place-items-center rounded-lg bg-slate-950 text-sm font-semibold text-white">
                  {{ index + 1 }}
                </span>
                <p class="text-sm font-semibold text-slate-500 sm:mt-3">{{ item.time }}</p>
              </div>
              <div>
                <h4 class="font-semibold text-slate-950">{{ item.title }}</h4>
                <p class="mt-1 text-sm leading-6 text-slate-600">{{ item.detail }}</p>
              </div>
            </li>
          }
        </ol>
      </section>
    </section>
  `
})
export class DemoHubComponent {
  readonly benefits: Benefit[] = [
    {
      icon: 'route',
      value: '3 Stationen',
      label: 'Ein roter Faden',
      detail: 'Vom lokalen Vorgang zur übergreifenden Steuerung.'
    },
    {
      icon: 'check',
      value: 'Weniger Reibung',
      label: 'Ehrenamt entlasten',
      detail: 'Klare nächste Schritte statt verstreuter Rückfragen.'
    },
    {
      icon: 'shield',
      value: 'Datensparsam',
      label: 'Spenden schützen',
      detail: 'Unklare Fälle bearbeiten, ohne unnötige Details offenzulegen.'
    },
    {
      icon: 'file',
      value: 'Prüfbar',
      label: 'Entscheidung absichern',
      detail: 'Freigaben, Exporte und Risiken nachvollziehbar machen.'
    }
  ];

  readonly demoCards: DemoCard[] = [
    {
      step: '01',
      label: 'Gemeinde',
      title: 'Ausgabenworkflow',
      duration: 'ca. 2 Minuten',
      route: '/gemeinde/ausgaben',
      icon: 'church',
      summary:
        'Zeigt den Alltag vor Ort: Beleg erfassen, Budget zuordnen, Freigabe klären und exportfähigen Stand erreichen.',
      proves: [
        'Gemeindeteams bekommen einen geführten Standardprozess.',
        'Budget, Belegstatus und Freigabe sind im selben Kontext sichtbar.'
      ],
      watch: [
        'Wie schnell ein offener Vorgang entscheidbar wird.',
        'Ob Rollen und Sprache für Ehrenamtliche verständlich bleiben.'
      ],
      cta: 'Gemeinde öffnen'
    },
    {
      step: '02',
      label: 'Spenden',
      title: 'Zuordnung und Datenschutz',
      duration: 'ca. 2 Minuten',
      route: '/spenden',
      icon: 'donation',
      summary:
        'Führt von Spendenabsicht und Verwendungszweck zu Matching, Klärfall und datensparsamer Bearbeitung.',
      proves: [
        'Eindeutige Spenden laufen ohne manuelle Nacharbeit durch.',
        'Unklare Fälle bleiben bearbeitbar, ohne Datenschutz aufzugeben.'
      ],
      watch: [
        'Welche Informationen für die Entscheidung wirklich nötig sind.',
        'Ob Spendenquittung und Zweckbindung sauber erklärt werden.'
      ],
      cta: 'Spenden öffnen'
    },
    {
      step: '03',
      label: 'Vereinigung',
      title: 'Steuerung und Prüfspur',
      duration: 'ca. 3 Minuten',
      route: '/vereinigung',
      icon: 'association',
      summary:
        'Wechselt in die Übersichtsebene: Risiken erkennen, Abschlüsse vergleichen und Nachweise für Prüfungen sichern.',
      proves: [
        'Die Vereinigung sieht Handlungsbedarf, ohne jede Gemeinde einzeln abzufragen.',
        'Aggregierte Kennzahlen und Prüfspur passen in denselben Entscheidungsraum.'
      ],
      watch: [
        'Ob Kennzahlen konkrete Steuerungsfragen beantworten.',
        'Wo Pilotgrenzen, Rechte und Exportanforderungen liegen.'
      ],
      cta: 'Vereinigung öffnen'
    }
  ];

  readonly talkTrack: TalkTrackItem[] = [
    {
      time: '0:00-1:00',
      title: 'Rahmen setzen',
      detail:
        'Den Pfad Gemeinde -> Spenden -> Vereinigung ankündigen und die drei Entscheiderfragen nennen: Entlastung, Datenschutz, Steuerbarkeit.'
    },
    {
      time: '1:00-3:00',
      title: 'Gemeinde zeigen',
      detail:
        'Einen Ausgabenvorgang öffnen und erklären, wie Belegstatus, Budget und Freigabe den nächsten Schritt eindeutig machen.'
    },
    {
      time: '3:00-5:00',
      title: 'Spenden durchlaufen',
      detail:
        'Erst einen eindeutigen Match zeigen, dann einen Klärfall. Fokus auf Zweckbindung, Spendenquittung und sparsame Datenanzeige.'
    },
    {
      time: '5:00-8:00',
      title: 'Vereinigung einordnen',
      detail:
        'Von Einzelvorgängen auf Steuerung wechseln: Risiken, Monatsabschluss, offene Freigaben und nachvollziehbare Prüfspur.'
    },
    {
      time: '8:00-10:00',
      title: 'Entscheidung vorbereiten',
      detail:
        'Pilotumfang, Erfolgsmessung und offene Integrationen festhalten. Abschlussfrage: Welche Gemeinde eignet sich als erster Test?'
    }
  ];
}
