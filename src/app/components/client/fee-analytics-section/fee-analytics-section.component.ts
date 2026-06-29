import { Component, Input } from '@angular/core';
import { FeeAnalytics } from '../../../models/client.model';

@Component({
  selector: 'app-fee-analytics-section',
  template: `
    <div class="fee-section">
      <h4 class="section-title">ניתוח עמלות</h4>
      <div class="fee-grid">
        <div class="fee-card">
          <div class="fee-label">עמלות בפועל 12ח</div>
          <div class="fee-value">{{format(fees.actualFees12m)}}</div>
        </div>
        <div class="fee-card">
          <div class="fee-label">עמלות תיאורטיות 12ח</div>
          <div class="fee-value">{{format(fees.theoreticalFees12m)}}</div>
        </div>
        <div class="fee-card">
          <div class="fee-label">שיעור הנחה ממוצע</div>
          <div class="fee-value accent">{{fees.avgDiscountRate.toFixed(1)}}%</div>
        </div>
        <div class="fee-card">
          <div class="fee-label">יחס הנחה להכנסות</div>
          <div class="fee-value">{{fees.discountToRevenueRatio.toFixed(2)}}</div>
        </div>
      </div>
      <div class="fee-bar-wrap">
        <div class="fee-bar-label">
          <span>בפועל</span>
          <span>תיאורטי</span>
        </div>
        <div class="fee-bar">
          <div class="fee-bar-actual" [style.width.%]="(fees.actualFees12m / (fees.theoreticalFees12m || 1)) * 100"></div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .fee-section { background: white; border: 1px solid hsl(215 20% 88%); border-radius: 10px; padding: 16px; }
    .section-title { font-size: 13px; font-weight: 600; color: hsl(220 30% 15%); margin: 0 0 12px; }
    .fee-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 16px; }
    .fee-card { border: 1px solid hsl(215 20% 92%); border-radius: 8px; padding: 12px; text-align: center; }
    .fee-label { font-size: 11px; color: hsl(215 15% 45%); margin-bottom: 6px; }
    .fee-value { font-size: 16px; font-weight: 700; color: hsl(220 30% 15%); direction: ltr; }
    .fee-value.accent { color: hsl(28 90% 55%); }
    .fee-bar-wrap { border: 1px solid hsl(215 20% 92%); border-radius: 8px; padding: 12px; }
    .fee-bar-label { display: flex; justify-content: space-between; font-size: 11px; color: hsl(215 15% 45%); margin-bottom: 6px; }
    .fee-bar { height: 10px; background: hsl(215 20% 92%); border-radius: 5px; overflow: hidden; }
    .fee-bar-actual { height: 100%; background: hsl(218 55% 22%); border-radius: 5px; transition: width 0.6s ease; }
  `]
})
export class FeeAnalyticsSectionComponent {
  @Input() fees: FeeAnalytics = { actualFees12m: 0, theoreticalFees12m: 0, avgDiscountRate: 0, discountToRevenueRatio: 0 };

  format(n: number): string {
    return '₪' + (n / 1e3).toFixed(0) + 'K';
  }
}
