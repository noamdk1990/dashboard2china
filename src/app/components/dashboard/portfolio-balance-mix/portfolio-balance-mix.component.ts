import { Component, Input } from '@angular/core';
import { BalanceDetail } from '../../../models/client.model';

@Component({
  selector: 'app-portfolio-balance-mix',
  template: `
    <div class="balance-mix">
      <h4 class="section-title">הרכב יתרות</h4>
      <div class="chart-wrap">
        <svg viewBox="0 0 200 200" class="donut">
          <circle cx="100" cy="100" r="80" fill="none" stroke="hsl(215 20% 90%)" stroke-width="24"/>
          <ng-container *ngFor="let seg of segments; let i = index">
            <circle cx="100" cy="100" r="80" fill="none"
              [attr.stroke]="seg.color"
              stroke-width="24"
              stroke-dasharray="{{seg.dash}}"
              stroke-dashoffset="{{seg.offset}}"
              stroke-linecap="round"
              transform="rotate(-90 100 100)"/>
          </ng-container>
          <text x="100" y="96" text-anchor="middle" class="center-label">סה"כ</text>
          <text x="100" y="118" text-anchor="middle" class="center-value">{{format(total)}}</text>
        </svg>
      </div>
      <div class="legend">
        <div *ngFor="let seg of segments" class="legend-row">
          <span class="dot" [style.background]="seg.color"></span>
          <span class="label">{{seg.label}}</span>
          <span class="value">{{format(seg.amount)}}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .balance-mix { background: white; border: 1px solid hsl(215 20% 88%); border-radius: 10px; padding: 16px; }
    .section-title { font-size: 13px; font-weight: 600; color: hsl(220 30% 15%); margin: 0 0 12px; }
    .chart-wrap { display: flex; justify-content: center; margin-bottom: 12px; }
    .donut { width: 140px; height: 140px; }
    .center-label { font-size: 11px; fill: hsl(215 15% 45%); }
    .center-value { font-size: 16px; font-weight: 700; fill: hsl(220 30% 15%); }
    .legend { display: flex; flex-direction: column; gap: 6px; }
    .legend-row { display: flex; align-items: center; gap: 8px; font-size: 12px; }
    .dot { width: 8px; height: 8px; border-radius: 50%; }
    .label { flex: 1; color: hsl(220 20% 30%); }
    .value { font-weight: 600; color: hsl(220 30% 15%); direction: ltr; }
  `]
})
export class PortfolioBalanceMixComponent {
  @Input() balanceDetails: BalanceDetail[] = [];

  private colors = ['hsl(218 55% 22%)', 'hsl(28 90% 55%)', 'hsl(160 60% 45%)', 'hsl(340 70% 55%)', 'hsl(200 60% 55%)'];
  private labels: Record<string, string> = {
    'balance-sheet': 'אשראי מאזני',
    'off-balance': 'אשראי לא מאזני',
    'unutilized': 'מסגרות לא מנוצלות'
  };

  get total(): number {
    return this.balanceDetails.reduce((s, d) => s + d.amount, 0);
  }

  get segments(): Array<{label: string; amount: number; color: string; dash: string; offset: string}> {
    const t = this.total || 1;
    let cumulative = 0;
    const circ = 2 * Math.PI * 80;
    return this.balanceDetails.map((d, i) => {
      const pct = d.amount / t;
      const dash = `${pct * circ} ${circ}`;
      const offset = `${-cumulative * circ}`;
      cumulative += pct;
      return {
        label: this.labels[d.category] || d.product,
        amount: d.amount,
        color: this.colors[i % this.colors.length],
        dash,
        offset
      };
    });
  }

  format(n: number): string {
    return '₪' + (n / 1e6).toFixed(1) + 'M';
  }
}
