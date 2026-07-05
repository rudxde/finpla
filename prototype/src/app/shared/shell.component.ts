import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  LucideBuilding2,
  LucideChurch,
  LucideHandCoins,
  LucideLandmark,
  LucideLayoutDashboard,
  LucideReceiptText,
  LucideRotateCcw
} from '@lucide/angular';
import { demoNavItems } from '../demo-data';
import { DemoStateService } from '../demo-state.service';

@Component({
  selector: 'app-shell',
  imports: [
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    LucideBuilding2,
    LucideChurch,
    LucideHandCoins,
    LucideLandmark,
    LucideLayoutDashboard,
    LucideReceiptText,
    LucideRotateCcw
  ],
  template: `
    <div class="min-h-screen bg-slate-50 text-slate-950">
      <aside
        class="fixed inset-y-0 left-0 z-20 hidden w-72 border-r border-slate-800 bg-[var(--sidebar)] text-[var(--sidebar-foreground)] lg:block"
      >
        <div class="flex h-full flex-col">
          <div class="border-b border-slate-700 px-5 py-5">
            <div class="flex items-center gap-3">
              <span class="grid h-10 w-10 place-items-center rounded-lg bg-teal-400/15 text-teal-200">
                <svg lucideBuilding2 size="22"></svg>
              </span>
              <div>
                <p class="text-sm text-slate-300">Click-Prototyp</p>
                <h1 class="text-base font-semibold">Finanzplattform</h1>
              </div>
            </div>
          </div>

          <nav class="flex-1 space-y-1 px-3 py-4">
            @for (item of navItems; track item.route) {
              <a
                class="group flex gap-3 rounded-lg px-3 py-3 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white focus-ring"
                routerLinkActive="bg-slate-800 text-white"
                [routerLinkActiveOptions]="{ exact: item.route === '/' }"
                [routerLink]="item.route"
              >
                <span class="mt-0.5 text-teal-200">
                  @switch (item.icon) {
                    @case ('dashboard') {
                      <svg lucideLayoutDashboard size="18"></svg>
                    }
                    @case ('expense') {
                      <svg lucideChurch size="18"></svg>
                    }
                    @case ('donation') {
                      <svg lucideHandCoins size="18"></svg>
                    }
                    @case ('receipt') {
                      <svg lucideReceiptText size="18"></svg>
                    }
                    @case ('bank') {
                      <svg lucideLandmark size="18"></svg>
                    }
                    @default {
                      <svg lucideBuilding2 size="18"></svg>
                    }
                  }
                </span>
                <span>
                  <span class="block font-medium">{{ item.label }}</span>
                  <span class="mt-0.5 block text-xs text-slate-400">{{ item.description }}</span>
                </span>
              </a>
            }
          </nav>

          <div class="border-t border-slate-700 p-4">
            <button
              class="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-600 px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
              type="button"
              (click)="state.resetAll()"
            >
              <svg lucideRotateCcw size="16"></svg>
              Demo zurücksetzen
            </button>
          </div>
        </div>
      </aside>

      <div class="lg:pl-72">
        <header
          class="sticky top-0 z-10 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur lg:hidden"
        >
          <div class="flex items-center justify-between gap-3">
            <div>
              <p class="text-xs font-medium uppercase tracking-wide text-slate-500">Click-Prototyp</p>
              <p class="font-semibold">Finanzplattform</p>
            </div>
            <button
              class="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm"
              type="button"
              (click)="state.resetAll()"
            >
              <svg lucideRotateCcw size="16"></svg>
              Reset
            </button>
          </div>
          <nav class="mt-3 flex gap-2 overflow-x-auto pb-1">
            @for (item of navItems; track item.route) {
              <a
                class="whitespace-nowrap rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-700"
                routerLinkActive="bg-slate-950 text-white"
                [routerLinkActiveOptions]="{ exact: item.route === '/' }"
                [routerLink]="item.route"
              >
                {{ item.label }}
              </a>
            }
          </nav>
        </header>

        <main class="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <router-outlet />
        </main>
      </div>
    </div>
  `
})
export class ShellComponent {
  readonly navItems = demoNavItems;
  readonly state = inject(DemoStateService);
}
