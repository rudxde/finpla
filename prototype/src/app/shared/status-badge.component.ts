import { Component, computed, input } from '@angular/core';
import { StatusTone } from '../demo.models';

@Component({
  selector: 'app-status-badge',
  template: `
    <span
      class="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium"
      [class]="classes()"
    >
      <span class="h-1.5 w-1.5 rounded-full bg-current"></span>
      {{ label() }}
    </span>
  `
})
export class StatusBadgeComponent {
  readonly label = input.required<string>();
  readonly tone = input<StatusTone>('neutral');

  readonly classes = computed(() => {
    switch (this.tone()) {
      case 'success':
        return 'border-emerald-200 bg-emerald-50 text-emerald-700';
      case 'warning':
        return 'border-amber-200 bg-amber-50 text-amber-800';
      case 'danger':
        return 'border-red-200 bg-red-50 text-red-700';
      case 'info':
        return 'border-sky-200 bg-sky-50 text-sky-700';
      default:
        return 'border-slate-200 bg-slate-50 text-slate-700';
    }
  });
}
