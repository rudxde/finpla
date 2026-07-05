import { Component, computed, inject } from '@angular/core';
import {
  LucideArrowLeft,
  LucideArrowRight,
  LucideBadgeCheck,
  LucideCircleCheck,
  LucideCreditCard,
  LucideEuro,
  LucideHandCoins,
  LucideLandmark,
  LucideReceiptText,
  LucideShieldCheck,
  LucideUserRound
} from '@lucide/angular';
import { DemoStateService } from '../../demo-state.service';

type DonorPaymentMethod = 'PayPal' | 'Überweisung';

@Component({
  selector: 'app-donor-flow',
  imports: [
    LucideArrowLeft,
    LucideArrowRight,
    LucideBadgeCheck,
    LucideCircleCheck,
    LucideCreditCard,
    LucideEuro,
    LucideHandCoins,
    LucideLandmark,
    LucideReceiptText,
    LucideShieldCheck,
    LucideUserRound
  ],
  template: `
    <section class="space-y-6">
      <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wide text-teal-700">Spenden</p>
          <h2 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Spende geben</h2>
          <p class="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            Ruhige öffentliche Spendenstrecke für Zweck, Bescheinigung, Betrag und Zahlungsweg.
            Keine echte Zahlung, keine externe Weiterleitung.
          </p>
        </div>

        <button
          class="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-teal-300 hover:text-teal-700"
          type="button"
          (click)="resetFlow()"
        >
          <svg lucideHandCoins size="17"></svg>
          Neu starten
        </button>
      </div>

      <div class="grid gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div class="space-y-5">
          <nav
            class="grid gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 shadow-sm sm:grid-cols-5"
            aria-label="Spendenfortschritt"
          >
            @for (step of stepLabels; track step.label; let index = $index) {
              <div class="bg-white px-3 py-3">
                <div class="flex items-center gap-2">
                  <span
                    class="grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-semibold"
                    [class.bg-teal-700]="state.donorFlowStepIndex() >= index"
                    [class.text-white]="state.donorFlowStepIndex() >= index"
                    [class.bg-slate-100]="state.donorFlowStepIndex() < index"
                    [class.text-slate-500]="state.donorFlowStepIndex() < index"
                  >
                    @if (state.donorFlowStepIndex() > index) {
                      <svg lucideCircleCheck size="15"></svg>
                    } @else {
                      {{ index + 1 }}
                    }
                  </span>
                  <span
                    class="text-sm font-medium"
                    [class.text-slate-950]="state.donorFlowStepIndex() === index"
                    [class.text-slate-500]="state.donorFlowStepIndex() !== index"
                  >
                    {{ step.label }}
                  </span>
                </div>
              </div>
            }
          </nav>

          <article class="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            @switch (state.donorFlowStepIndex()) {
              @case (0) {
                <div class="flex items-start gap-3">
                  <span class="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-700">
                    <svg lucideHandCoins size="22"></svg>
                  </span>
                  <div>
                    <p class="text-sm font-medium text-slate-500">Schritt 1</p>
                    <h3 class="mt-1 text-xl font-semibold text-slate-950">Wofür möchten Sie spenden?</h3>
                    <p class="mt-2 text-sm leading-6 text-slate-600">
                      Der Zweck erscheint später auch in der Zahlungsreferenz.
                    </p>
                  </div>
                </div>

                <div class="mt-6 grid gap-3">
                  @for (purpose of purposeOptions; track purpose.value) {
                    <button
                      class="focus-ring flex items-start justify-between gap-4 rounded-lg border px-4 py-4 text-left transition"
                      type="button"
                      [class.border-teal-300]="state.donationPurpose() === purpose.value"
                      [class.bg-teal-50]="state.donationPurpose() === purpose.value"
                      [class.border-slate-200]="state.donationPurpose() !== purpose.value"
                      [class.hover:border-slate-300]="state.donationPurpose() !== purpose.value"
                      (click)="choosePurpose(purpose.value)"
                    >
                      <span>
                        <span class="block text-base font-semibold text-slate-950">{{ purpose.label }}</span>
                        <span class="mt-1 block text-sm leading-6 text-slate-600">{{ purpose.detail }}</span>
                      </span>
                      @if (state.donationPurpose() === purpose.value) {
                        <svg lucideBadgeCheck class="mt-0.5 shrink-0 text-teal-700" size="19"></svg>
                      }
                    </button>
                  }
                </div>

                <div class="mt-6 flex justify-end">
                  <button
                    class="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                    type="button"
                    (click)="continueFromPurpose()"
                  >
                    Weiter
                    <svg lucideArrowRight size="17"></svg>
                  </button>
                </div>
              }

              @case (1) {
                <div class="flex items-start gap-3">
                  <span class="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-700">
                    <svg lucideReceiptText size="22"></svg>
                  </span>
                  <div>
                    <p class="text-sm font-medium text-slate-500">Schritt 2</p>
                    <h3 class="mt-1 text-xl font-semibold text-slate-950">
                      Spendenbescheinigung gewünscht?
                    </h3>
                    <p class="mt-2 text-sm leading-6 text-slate-600">
                      Falls ja, fragen wir nur die Daten ab, die für die Bescheinigung nötig sind.
                    </p>
                  </div>
                </div>

                <div class="mt-6 grid gap-3 md:grid-cols-2">
                  <button
                    class="focus-ring rounded-lg border border-slate-200 px-4 py-5 text-left transition hover:border-teal-300 hover:bg-teal-50"
                    type="button"
                    (click)="chooseReceipt(true)"
                  >
                    <span class="flex items-center gap-3">
                      <span class="grid h-10 w-10 place-items-center rounded-lg bg-teal-50 text-teal-700">
                        <svg lucideUserRound size="20"></svg>
                      </span>
                      <span>
                        <span class="block font-semibold text-slate-950">Ja, bitte ausstellen</span>
                        <span class="mt-1 block text-sm leading-6 text-slate-600">
                          Name, Adresse und Telefon werden abgefragt.
                        </span>
                      </span>
                    </span>
                  </button>
                  <button
                    class="focus-ring rounded-lg border border-slate-200 px-4 py-5 text-left transition hover:border-teal-300 hover:bg-teal-50"
                    type="button"
                    (click)="chooseReceipt(false)"
                  >
                    <span class="flex items-center gap-3">
                      <span class="grid h-10 w-10 place-items-center rounded-lg bg-slate-100 text-slate-700">
                        <svg lucideShieldCheck size="20"></svg>
                      </span>
                      <span>
                        <span class="block font-semibold text-slate-950">Nein, anonym fortfahren</span>
                        <span class="mt-1 block text-sm leading-6 text-slate-600">
                          Keine privaten Angaben in diesem Ablauf.
                        </span>
                      </span>
                    </span>
                  </button>
                </div>

                <div class="mt-6">
                  <button
                    class="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300"
                    type="button"
                    (click)="goBack()"
                  >
                    <svg lucideArrowLeft size="17"></svg>
                    Zurück
                  </button>
                </div>
              }

              @case (2) {
                <form (submit)="continueFromDetails($event)">
                  <div class="flex items-start gap-3">
                    <span class="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-700">
                      <svg lucideUserRound size="22"></svg>
                    </span>
                    <div>
                      <p class="text-sm font-medium text-slate-500">Schritt 3</p>
                      <h3 class="mt-1 text-xl font-semibold text-slate-950">Daten für die Bescheinigung</h3>
                      <p class="mt-2 text-sm leading-6 text-slate-600">
                        Diese Angaben bleiben im Demoablauf lokal sichtbar und werden nicht übertragen.
                      </p>
                    </div>
                  </div>

                  <div class="mt-6 grid gap-4">
                    <div>
                      <label class="text-sm font-medium text-slate-700" for="donor-name">
                        Vollständiger Name
                      </label>
                      <input
                        class="focus-ring mt-2 h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-950 shadow-sm"
                        id="donor-name"
                        autocomplete="name"
                        required
                        type="text"
                        [value]="state.donorName()"
                        (input)="updateName($any($event.target).value)"
                      />
                    </div>

                    <div>
                      <label class="text-sm font-medium text-slate-700" for="donor-address">
                        Anschrift
                      </label>
                      <textarea
                        class="focus-ring mt-2 min-h-24 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm font-medium leading-6 text-slate-950 shadow-sm"
                        id="donor-address"
                        autocomplete="street-address"
                        required
                        [value]="state.donorAddress()"
                        (input)="updateAddress($any($event.target).value)"
                      ></textarea>
                    </div>

                    <div>
                      <label class="text-sm font-medium text-slate-700" for="donor-phone">
                        Telefon
                      </label>
                      <input
                        class="focus-ring mt-2 h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-950 shadow-sm"
                        id="donor-phone"
                        autocomplete="tel"
                        required
                        type="tel"
                        [value]="state.donorPhone()"
                        (input)="updatePhone($any($event.target).value)"
                      />
                    </div>
                  </div>

                  <div class="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      class="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300"
                      type="button"
                      (click)="goBack()"
                    >
                      <svg lucideArrowLeft size="17"></svg>
                      Zurück
                    </button>
                    <button
                      class="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                      type="submit"
                      [disabled]="!detailsValid()"
                    >
                      Weiter
                      <svg lucideArrowRight size="17"></svg>
                    </button>
                  </div>
                </form>
              }

              @case (3) {
                <form (submit)="continueFromAmount($event)">
                  <div class="flex items-start gap-3">
                    <span class="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-700">
                      <svg lucideEuro size="22"></svg>
                    </span>
                    <div>
                      <p class="text-sm font-medium text-slate-500">Schritt 4</p>
                      <h3 class="mt-1 text-xl font-semibold text-slate-950">Welchen Betrag möchten Sie geben?</h3>
                      <p class="mt-2 text-sm leading-6 text-slate-600">
                        Der Betrag wird direkt für PayPal-Mock und Überweisungsdaten genutzt.
                      </p>
                    </div>
                  </div>

                  <div class="mt-6">
                    <label class="text-sm font-medium text-slate-700" for="donation-amount-public">
                      Betrag
                    </label>
                    <div class="relative mt-2">
                      <input
                        class="focus-ring h-14 w-full rounded-lg border border-slate-300 bg-white pl-11 pr-4 text-xl font-semibold text-slate-950 shadow-sm"
                        id="donation-amount-public"
                        inputmode="decimal"
                        min="1"
                        required
                        type="number"
                        [value]="state.donationAmount()"
                        (input)="updateAmount($any($event.target).value)"
                      />
                      <svg
                        lucideEuro
                        class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        size="19"
                      ></svg>
                    </div>

                    <div class="mt-3 flex flex-wrap gap-2">
                      @for (amount of quickAmounts; track amount) {
                        <button
                          class="focus-ring rounded-full border px-3 py-1.5 text-sm font-medium transition"
                          type="button"
                          [class.border-teal-300]="state.donationAmount() === amount"
                          [class.bg-teal-50]="state.donationAmount() === amount"
                          [class.text-teal-800]="state.donationAmount() === amount"
                          [class.border-slate-200]="state.donationAmount() !== amount"
                          [class.text-slate-600]="state.donationAmount() !== amount"
                          [class.hover:border-slate-300]="state.donationAmount() !== amount"
                          (click)="setAmount(amount)"
                        >
                          {{ formatCurrency(amount) }}
                        </button>
                      }
                    </div>
                  </div>

                  <div class="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      class="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300"
                      type="button"
                      (click)="goBack()"
                    >
                      <svg lucideArrowLeft size="17"></svg>
                      Zurück
                    </button>
                    <button
                      class="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                      type="submit"
                    >
                      Zur Zahlung
                      <svg lucideArrowRight size="17"></svg>
                    </button>
                  </div>
                </form>
              }

              @default {
                <div class="flex items-start gap-3">
                  <span class="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-700">
                    <svg lucideCreditCard size="22"></svg>
                  </span>
                  <div>
                    <p class="text-sm font-medium text-slate-500">Schritt 5</p>
                    <h3 class="mt-1 text-xl font-semibold text-slate-950">Zahlungsweg wählen</h3>
                    <p class="mt-2 text-sm leading-6 text-slate-600">
                      Wählen Sie PayPal für die Weiterleitungsansicht oder Überweisung für die Bankdaten.
                    </p>
                  </div>
                </div>

                <div class="mt-6 grid gap-3 md:grid-cols-2">
                  <button
                    class="focus-ring rounded-lg border px-4 py-5 text-left transition"
                    type="button"
                    [class.border-teal-300]="state.donorPaymentMethod() === 'PayPal'"
                    [class.bg-teal-50]="state.donorPaymentMethod() === 'PayPal'"
                    [class.border-slate-200]="state.donorPaymentMethod() !== 'PayPal'"
                    [class.hover:border-slate-300]="state.donorPaymentMethod() !== 'PayPal'"
                    (click)="selectPayment('PayPal')"
                  >
                    <span class="flex items-center gap-3">
                      <span class="grid h-10 w-10 place-items-center rounded-lg bg-slate-950 text-white">
                        <svg lucideCreditCard size="20"></svg>
                      </span>
                      <span>
                        <span class="block font-semibold text-slate-950">PayPal</span>
                        <span class="mt-1 block text-sm leading-6 text-slate-600">
                          Weiterleitung wird nur simuliert.
                        </span>
                      </span>
                    </span>
                  </button>

                  <button
                    class="focus-ring rounded-lg border px-4 py-5 text-left transition"
                    type="button"
                    [class.border-teal-300]="state.donorPaymentMethod() === 'Überweisung'"
                    [class.bg-teal-50]="state.donorPaymentMethod() === 'Überweisung'"
                    [class.border-slate-200]="state.donorPaymentMethod() !== 'Überweisung'"
                    [class.hover:border-slate-300]="state.donorPaymentMethod() !== 'Überweisung'"
                    (click)="selectPayment('Überweisung')"
                  >
                    <span class="flex items-center gap-3">
                      <span class="grid h-10 w-10 place-items-center rounded-lg bg-teal-50 text-teal-700">
                        <svg lucideLandmark size="20"></svg>
                      </span>
                      <span>
                        <span class="block font-semibold text-slate-950">Überweisung</span>
                        <span class="mt-1 block text-sm leading-6 text-slate-600">
                          IBAN, Betrag und Referenz anzeigen.
                        </span>
                      </span>
                    </span>
                  </button>
                </div>

                @if (state.donorPaymentMethod() === 'PayPal') {
                  <section class="mt-6 rounded-lg border border-teal-200 bg-teal-50 p-5">
                    <div class="flex gap-3">
                      <span class="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-teal-700 shadow-sm">
                        <svg lucideCircleCheck size="21"></svg>
                      </span>
                      <div>
                        <p class="font-semibold text-slate-950">PayPal-Weiterleitung vorbereitet</p>
                        <p class="mt-2 text-sm leading-6 text-teal-950">
                          In der echten Anwendung würde jetzt PayPal geöffnet. Dieser Prototyp bleibt
                          hier und bestätigt nur die vorbereitete Spende über {{ formatCurrency(state.donationAmount()) }}.
                        </p>
                        <dl class="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                          <div>
                            <dt class="text-teal-800">Zweck</dt>
                            <dd class="font-semibold text-slate-950">{{ state.donationPurpose() }}</dd>
                          </div>
                          <div>
                            <dt class="text-teal-800">Bescheinigung</dt>
                            <dd class="font-semibold text-slate-950">{{ receiptSummary() }}</dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </section>
                }

                @if (state.donorPaymentMethod() === 'Überweisung') {
                  <section class="mt-6 rounded-lg border border-teal-200 bg-teal-50 p-5">
                    <div class="flex gap-3">
                      <span class="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-teal-700 shadow-sm">
                        <svg lucideLandmark size="21"></svg>
                      </span>
                      <div class="min-w-0 flex-1">
                        <p class="font-semibold text-slate-950">Überweisungsdaten bereit</p>
                        <p class="mt-2 text-sm leading-6 text-teal-950">
                          Bitte übernehmen Sie die Referenz exakt, damit die Spende eindeutig zugeordnet wird.
                        </p>

                        <dl class="mt-4 grid gap-3 text-sm">
                          <div class="flex flex-col gap-1 border-t border-teal-200 pt-3 sm:flex-row sm:items-center sm:justify-between">
                            <dt class="text-teal-800">Empfänger</dt>
                            <dd class="font-semibold text-slate-950">Freikirche Nordstadt</dd>
                          </div>
                          <div class="flex flex-col gap-1 border-t border-teal-200 pt-3 sm:flex-row sm:items-center sm:justify-between">
                            <dt class="text-teal-800">IBAN</dt>
                            <dd class="break-all font-mono font-semibold text-slate-950">DE12 1000 0000 0000 0426 00</dd>
                          </div>
                          <div class="flex flex-col gap-1 border-t border-teal-200 pt-3 sm:flex-row sm:items-center sm:justify-between">
                            <dt class="text-teal-800">Betrag</dt>
                            <dd class="font-semibold text-slate-950">{{ formatCurrency(state.donationAmount()) }}</dd>
                          </div>
                          <div class="flex flex-col gap-1 border-t border-teal-200 pt-3 sm:flex-row sm:items-center sm:justify-between">
                            <dt class="text-teal-800">Eindeutige Referenz</dt>
                            <dd class="break-all font-mono text-lg font-semibold text-slate-950">
                              {{ state.donorReference() }}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </section>
                }

                <div class="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    class="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300"
                    type="button"
                    (click)="goBack()"
                  >
                    <svg lucideArrowLeft size="17"></svg>
                    Zurück
                  </button>
                  @if (state.donorPaymentMethod()) {
                    <button
                      class="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                      type="button"
                      (click)="resetFlow()"
                    >
                      Weitere Spende
                      <svg lucideHandCoins size="17"></svg>
                    </button>
                  }
                </div>
              }
            }
          </article>
        </div>

        <aside class="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div class="flex items-start gap-3">
            <span class="grid h-10 w-10 place-items-center rounded-lg bg-slate-100 text-slate-700">
              <svg lucideReceiptText size="20"></svg>
            </span>
            <div>
              <p class="text-sm font-medium text-slate-500">Ihre Spende</p>
              <h3 class="mt-1 text-lg font-semibold text-slate-950">Zusammenfassung</h3>
            </div>
          </div>

          <dl class="mt-5 space-y-4 text-sm">
            <div>
              <dt class="text-slate-500">Zweck</dt>
              <dd class="mt-1 font-semibold text-slate-950">{{ state.donationPurpose() }}</dd>
              <dd class="mt-1 text-slate-600">{{ selectedPurposeDetail() }}</dd>
            </div>
            <div class="border-t border-slate-200 pt-4">
              <dt class="text-slate-500">Bescheinigung</dt>
              <dd class="mt-1 font-semibold text-slate-950">{{ receiptSummary() }}</dd>
            </div>
            @if (state.donorWantsReceipt()) {
              <div class="border-t border-slate-200 pt-4">
                <dt class="text-slate-500">Kontakt</dt>
                <dd class="mt-1 font-semibold text-slate-950">
                  {{ state.donorName() || 'Noch offen' }}
                </dd>
                <dd class="mt-1 whitespace-pre-line text-slate-600">
                  {{ state.donorAddress() || 'Adresse fehlt' }}
                </dd>
                <dd class="mt-1 text-slate-600">{{ state.donorPhone() || 'Telefon fehlt' }}</dd>
              </div>
            }
            <div class="border-t border-slate-200 pt-4">
              <dt class="text-slate-500">Betrag</dt>
              <dd class="mt-1 text-2xl font-semibold text-slate-950">
                {{ formatCurrency(state.donationAmount()) }}
              </dd>
            </div>
            <div class="border-t border-slate-200 pt-4">
              <dt class="text-slate-500">Zahlungsweg</dt>
              <dd class="mt-1 font-semibold text-slate-950">{{ paymentSummary() }}</dd>
            </div>
          </dl>

          <div class="mt-5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600">
            <p class="font-semibold text-slate-950">Hinweis</p>
            <p class="mt-1">
              Dieser Prototyp speichert nichts dauerhaft und löst keine Zahlung aus.
            </p>
          </div>
        </aside>
      </div>
    </section>
  `
})
export class DonorFlowComponent {
  readonly state = inject(DemoStateService);

  readonly stepLabels = [
    { label: 'Zweck' },
    { label: 'Bescheinigung' },
    { label: 'Kontakt' },
    { label: 'Betrag' },
    { label: 'Zahlung' }
  ];

  readonly purposeOptions = [
    {
      value: 'Jugendarbeit',
      label: 'Jugendarbeit',
      detail: 'Freizeiten, Material und Begleitung für Jugendliche'
    },
    {
      value: 'Diakonie',
      label: 'Diakonie',
      detail: 'Direkte Hilfe, Beratung und lokale Unterstützung'
    },
    {
      value: 'Allgemeine Spende',
      label: 'Allgemeine Spende',
      detail: 'Gemeindearbeit ohne feste Zweckbindung'
    }
  ];

  readonly quickAmounts = [50, 120, 250, 500];
  readonly selectedPurposeDetail = computed(
    () =>
      this.purposeOptions.find((purpose) => purpose.value === this.state.donationPurpose())?.detail ??
      ''
  );
  readonly detailsValid = computed(
    () =>
      this.state.donorName().trim().length > 1 &&
      this.state.donorAddress().trim().length > 4 &&
      this.state.donorPhone().trim().length > 3
  );

  private readonly currencyFormatter = new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0
  });

  choosePurpose(purpose: string) {
    this.state.donationPurpose.set(purpose || this.purposeOptions[0].value);
  }

  continueFromPurpose() {
    this.state.nextDonorFlowStep();
  }

  chooseReceipt(wantsReceipt: boolean) {
    this.state.donorWantsReceipt.set(wantsReceipt);

    if (wantsReceipt) {
      this.state.nextDonorFlowStep();
      return;
    }

    this.state.donorFlowStepIndex.set(3);
    this.state.donorName.set('');
    this.state.donorAddress.set('');
    this.state.donorPhone.set('');
  }

  continueFromDetails(event: Event) {
    event.preventDefault();

    if (this.detailsValid()) {
      this.state.nextDonorFlowStep();
    }
  }

  continueFromAmount(event: Event) {
    event.preventDefault();

    if (this.state.donationAmount() > 0) {
      this.state.nextDonorFlowStep();
    }
  }

  selectPayment(method: DonorPaymentMethod) {
    this.state.donorPaymentMethod.set(method);
  }

  goBack() {
    const step = this.state.donorFlowStepIndex();

    if (step === 3 && this.state.donorWantsReceipt() === false) {
      this.state.donorFlowStepIndex.set(1);
      return;
    }

    this.state.previousDonorFlowStep();
  }

  resetFlow() {
    this.state.resetDonorFlow();
  }

  setAmount(amount: number) {
    this.state.donationAmount.set(amount);
  }

  updateAmount(rawValue: string) {
    const amount = Number(rawValue);

    if (Number.isFinite(amount) && amount > 0) {
      this.state.donationAmount.set(Math.round(amount));
    }
  }

  updateName(value: string) {
    this.state.donorName.set(value);
  }

  updateAddress(value: string) {
    this.state.donorAddress.set(value);
  }

  updatePhone(value: string) {
    this.state.donorPhone.set(value);
  }

  receiptSummary() {
    const wantsReceipt = this.state.donorWantsReceipt();

    if (wantsReceipt === null) {
      return 'Noch nicht gewählt';
    }

    return wantsReceipt ? 'Ja, Bescheinigung gewünscht' : 'Nein';
  }

  paymentSummary() {
    const method = this.state.donorPaymentMethod();

    if (method === 'Überweisung') {
      return 'Überweisung';
    }

    return method ?? 'Noch nicht gewählt';
  }

  formatCurrency(amount: number) {
    return this.currencyFormatter.format(amount);
  }
}
