import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-status-indicators',
  template: `
    <div class="status-widget">
      <h4 class="section-title">סטטוס פרויקט</h4>
      <div class="status-list">
        <div class="status-row" *ngFor="let s of statuses">
          <div class="status-dot" [class]="s.state"></div>
          <span class="status-label">{{s.label}}</span>
          <span class="status-date" *ngIf="s.date">{{s.date}}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .status-widget { background: white; border: 1px solid hsl(215 20% 88%); border-radius: 10px; padding: 16px; }
    .section-title { font-size: 13px; font-weight: 600; color: hsl(220 30% 15%); margin: 0 0 12px; }
    .status-list { display: flex; flex-direction: column; gap: 10px; }
    .status-row { display: flex; align-items: center; gap: 10px; padding: 8px 12px; border-radius: 6px; background: hsl(220 20% 98%); }
    .status-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .status-dot.done { background: hsl(160 60% 45%); }
    .status-dot.active { background: hsl(28 90% 55%); box-shadow: 0 0 0 3px hsl(28 90% 55% / 0.2); }
    .status-dot.pending { background: hsl(215 20% 80%); }
    .status-label { flex: 1; font-size: 12px; color: hsl(220 20% 25%); }
    .status-date { font-size: 11px; color: hsl(215 15% 45%); }
  `]
})
export class StatusIndicatorsComponent {
  @Input() statuses: Array<{label: string; state: 'done' | 'active' | 'pending'; date?: string}> = [];
}
