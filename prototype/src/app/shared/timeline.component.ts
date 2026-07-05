import { Component, input } from '@angular/core';
import { DemoStep } from '../demo.models';

@Component({
  selector: 'app-timeline',
  template: `
    <ol class="space-y-3">
      @for (step of steps(); track step.id; let last = $last) {
        <li class="grid grid-cols-[1.75rem_1fr] gap-3">
          <div class="flex flex-col items-center">
            <span
              class="grid h-7 w-7 place-items-center rounded-full border text-xs font-semibold"
              [class.border-teal-500]="step.done"
              [class.bg-teal-50]="step.done"
              [class.text-teal-700]="step.done"
              [class.border-slate-200]="!step.done"
              [class.bg-white]="!step.done"
              [class.text-slate-400]="!step.done"
            >
              {{ step.done ? '✓' : '·' }}
            </span>
            @if (!last) {
              <span class="h-full min-h-5 w-px bg-slate-200"></span>
            }
          </div>
          <div class="pb-3">
            <p class="text-sm font-semibold text-slate-950">{{ step.label }}</p>
            <p class="mt-1 text-sm text-slate-600">{{ step.detail }}</p>
          </div>
        </li>
      }
    </ol>
  `
})
export class TimelineComponent {
  readonly steps = input.required<DemoStep[]>();
}
