import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../../services/data.service';
import { Client } from '../../models/client.model';

@Component({
  selector: 'app-client-view',
  template: `
    <div class="client-page" *ngIf="client">
      <div class="client-header">
        <div class="client-info">
          <h1 class="client-name">{{ client.name }}</h1>
          <div class="client-meta">
            <span class="meta-item">ח.פ. {{ client.companyId }}</span>
            <span class="meta-item">סניף {{ client.branch }} / חשבון {{ client.account }}</span>
            <span class="meta-item">{{ client.sector }}</span>
            <span class="tag" [class.good]="client.rorwa >= 2">RoRWA {{ client.rorwa }}%</span>
          </div>
        </div>
      </div>

      <div class="tabs">
        <button
          *ngFor="let tab of tabs"
          (click)="activeTab = tab.id"
          [class.active]="activeTab === tab.id"
          class="tab-btn"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="tab-content" *ngIf="activeTab === 'overview'">
        <div class="metrics-grid">
          <div class="metric-card">
            <span class="metric-label">יתרת אשראי מושכת</span>
            <p class="metric-value">{{ formatCurrency(client.balanceSheetCredit) }}</p>
          </div>
          <div class="metric-card">
            <span class="metric-label">אשראי מחוץ למאזן</span>
            <p class="metric-value">{{ formatCurrency(client.offBalanceSheet) }}</p>
          </div>
          <div class="metric-card">
            <span class="metric-label">מסגרות שלא נוצלו</span>
            <p class="metric-value">{{ formatCurrency(client.unutilizedLimits) }}</p>
          </div>
          <div class="metric-card">
            <span class="metric-label">הכנסות YTD</span>
            <p class="metric-value">{{ formatCurrency(client.revenueYTD) }}</p>
          </div>
        </div>

        <app-client-trend-charts></app-client-trend-charts>

        <div class="section">
          <h3 class="section-title">הלוואות פעילות</h3>
          <table class="data-table">
            <thead>
              <tr>
                <th>סוג הלוואה</th>
                <th>קרן</th>
                <th>יתרה</th>
                <th>סוג ריבית</th>
                <th>ריבית</th>
                <th>מועד פירעון</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let loan of client.loans">
                <td>{{ loan.type }}</td>
                <td>{{ formatCurrency(loan.principal) }}</td>
                <td>{{ formatCurrency(loan.balance) }}</td>
                <td>{{ loan.interestType }}</td>
                <td>{{ loan.rate }}%</td>
                <td>{{ loan.maturity }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="tab-content" *ngIf="activeTab === 'risk'">
        <div class="risk-section">
          <h3 class="section-title">תשואת תאבחנים</h3>
          <div class="risk-score">
            <span class="score-value">{{ client.tavchanimScore }}</span>
            <span class="score-grade">ציון {{ client.tavchanimGrade }}</span>
          </div>
        </div>
        <div class="risk-section">
          <h3 class="section-title">סיכוני אקלים</h3>
          <div class="climate-grid">
            <div class="climate-item">
              <span class="climate-label">סיכון מעבר פיזי</span>
              <span class="climate-value">{{ client.climatePhysical }}</span>
            </div>
            <div class="climate-item">
              <span class="climate-label">סיכון מעבר טכנולוגי</span>
              <span class="climate-value">{{ client.climateTransition }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="tab-content" *ngIf="activeTab === 'fees'">
        <app-fee-analytics-section></app-fee-analytics-section>
      </div>
    </div>
  `,
  styles: [`
    .client-page { max-width: 1200px; }
    .client-header { margin-bottom: 24px; }
    .client-name { font-size: 22px; font-weight: 700; margin: 0 0 8px; color: hsl(220 30% 15%); }
    .client-meta { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
    .meta-item { font-size: 13px; color: hsl(215 15% 45%); }
    .tag {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 12px;
      font-size: 11px;
      font-weight: 600;
      background: hsl(0 60% 95%);
      color: hsl(0 60% 50%);
    }
    .tag.good { background: hsl(140 50% 95%); color: hsl(140 50% 35%); }
    .tabs {
      display: flex;
      gap: 4px;
      border-bottom: 1px solid hsl(215 20% 88%);
      margin-bottom: 24px;
    }
    .tab-btn {
      padding: 10px 16px;
      border: none;
      background: transparent;
      font-family: inherit;
      font-size: 13px;
      color: hsl(215 15% 45%);
      cursor: pointer;
      border-bottom: 2px solid transparent;
      margin-bottom: -1px;
      transition: color 0.15s;
    }
    .tab-btn:hover { color: hsl(220 30% 15%); }
    .tab-btn.active { color: hsl(218 55% 22%); border-bottom-color: hsl(28 90% 50%); font-weight: 500; }
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-bottom: 24px;
    }
    .metric-card {
      background: white;
      border: 1px solid hsl(215 20% 88%);
      border-radius: 10px;
      padding: 16px;
    }
    .metric-label { font-size: 11px; color: hsl(215 15% 45%); display: block; margin-bottom: 4px; }
    .metric-value { font-size: 20px; font-weight: 700; margin: 0; color: hsl(220 30% 15%); }
    .section { margin-bottom: 24px; }
    .section-title { font-size: 15px; font-weight: 600; margin: 0 0 12px; color: hsl(220 30% 15%); }
    .data-table {
      width: 100%;
      border-collapse: collapse;
      background: white;
      border: 1px solid hsl(215 20% 88%);
      border-radius: 10px;
      overflow: hidden;
    }
    .data-table th, .data-table td { padding: 12px 16px; text-align: right; font-size: 13px; }
    .data-table th { background: hsl(220 23% 97%); font-weight: 600; color: hsl(215 15% 35%); border-bottom: 1px solid hsl(215 20% 88%); }
    .data-table td { border-bottom: 1px solid hsl(215 20% 93%); color: hsl(220 30% 20%); }
    .risk-section { background: white; border: 1px solid hsl(215 20% 88%); border-radius: 10px; padding: 20px; margin-bottom: 16px; }
    .risk-score { display: flex; align-items: center; gap: 12px; }
    .score-value { font-size: 36px; font-weight: 700; color: hsl(28 90% 50%); }
    .score-grade { font-size: 14px; color: hsl(215 15% 45%); }
    .climate-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
    .climate-item { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid hsl(215 20% 93%); }
    .climate-label { font-size: 13px; color: hsl(215 15% 35%); }
    .climate-value { font-size: 13px; font-weight: 600; color: hsl(220 30% 15%); }
    @media (max-width: 900px) {
      .metrics-grid { grid-template-columns: repeat(2, 1fr); }
    }
  `]
})
export class ClientViewComponent implements OnInit {
  client: Client | undefined;
  activeTab = 'overview';
  tabs = [
    { id: 'overview', label: 'סקירה כללית' },
    { id: 'risk', label: 'סיכונים' },
    { id: 'fees', label: 'עמלות' },
  ];

  constructor(private route: ActivatedRoute, private dataService: DataService) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.client = this.dataService.clients.find(c => c.id === id);
    }
  }

  formatCurrency(value: number): string {
    if (value >= 1_000_000) return '₪' + (value / 1_000_000).toFixed(1) + 'M';
    if (value >= 1_000) return '₪' + (value / 1_000).toFixed(0) + 'K';
    return '₪' + value;
  }
}
