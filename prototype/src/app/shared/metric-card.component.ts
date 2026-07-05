import { Component, input } from '@angular/core';
import { Metric } from '../demo.models';
import { StatusBadgeComponent } from './status-badge.component';

@Component({
  selector: 'app-metric-card',
  imports: [StatusBadgeComponent],
  template: `
    <section class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="text-sm font-medium text-slate-500">{{ metric().label }}</p>
          <p class="mt-2 text-2xl font-semibold text-slate-950">{{ metric().value }}</p>
        </div>
        <app-status-badge [label]="metric().tone" [tone]="metric().tone" />
      </div>
      <p class="mt-3 text-sm text-slate-600">{{ metric().detail }}</p>
    </section>
  `
})
export class MetricCardComponent {
  readonly metric = input.required<Metric>();
}
