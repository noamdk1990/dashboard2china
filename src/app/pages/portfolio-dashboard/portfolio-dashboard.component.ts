import { Component } from '@angular/core';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-portfolio-dashboard',
  template: `
    <div class="dashboard-page">
      <div class="page-header">
        <div>
          <h1 class="page-title">תמונת התיק</h1>
          <p class="page-subtitle">סקירה כללית של תיק הלקוחות התאגידי</p>
        </div>
        <div class="header-actions">
          <span class="badge">עדכון אחרון: 15.06.2025</span>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-header">
            <svg class="kpi-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
              <polyline points="17 6 23 6 23 12"/>
            </svg>
            <span class="kpi-label">RoRWA תיק</span>
          </div>
          <p class="kpi-value accent">2.92%</p>
          <p class="kpi-change">+0.15% מהשנה שעברה</p>
        </div>
        <div class="kpi-card">
          <div class="kpi-header">
            <svg class="kpi-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="1" y="4" width="22" height="16" rx="2"/>
              <line x1="1" y1="10" x2="23" y2="10"/>
            </svg>
            <span class="kpi-label">יתרת אשראי מושכת</span>
          </div>
          <p class="kpi-value">₪1.2B</p>
          <p class="kpi-change">+8% מהשנה שעברה</p>
        </div>
        <div class="kpi-card">
          <div class="kpi-header">
            <svg class="kpi-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
            <span class="kpi-label">הכנסות שנתיות</span>
          </div>
          <p class="kpi-value">₪45.2M</p>
          <p class="kpi-change">+12% מהשנה שעברה</p>
        </div>
        <div class="kpi-card">
          <div class="kpi-header">
            <svg class="kpi-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            <span class="kpi-label">לקוחות פעילים</span>
          </div>
          <p class="kpi-value">42</p>
          <p class="kpi-change">3 חדשים החודש</p>
        </div>
      </div>

      <div class="dashboard-grid">
        <div class="dashboard-card wide">
          <app-portfolio-balance-mix></app-portfolio-balance-mix>
        </div>
        <div class="dashboard-card">
          <app-daily-activity-tables></app-daily-activity-tables>
        </div>
        <div class="dashboard-card">
          <app-upcoming-maturities></app-upcoming-maturities>
        </div>
        <div class="dashboard-card wide">
          <app-framework-expiry></app-framework-expiry>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-page {
      max-width: 1200px;
    }
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
    }
    .page-title {
      font-size: 22px;
      font-weight: 700;
      margin: 0 0 4px;
      color: hsl(220 30% 15%);
    }
    .page-subtitle {
      font-size: 13px;
      color: hsl(215 15% 45%);
      margin: 0;
    }
    .header-actions {
      display: flex;
      gap: 8px;
    }
    .badge {
      padding: 4px 10px;
      border-radius: 12px;
      background: hsl(215 20% 93%);
      font-size: 11px;
      color: hsl(215 15% 45%);
    }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-bottom: 24px;
    }
    .kpi-card {
      background: white;
      border: 1px solid hsl(215 20% 88%);
      border-radius: 10px;
      padding: 16px;
    }
    .kpi-header {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 8px;
    }
    .kpi-icon {
      width: 14px;
      height: 14px;
      color: hsl(215 15% 45%);
    }
    .kpi-label {
      font-size: 11px;
      color: hsl(215 15% 45%);
    }
    .kpi-value {
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 4px;
      color: hsl(220 30% 15%);
    }
    .kpi-value.accent {
      color: hsl(28 90% 50%);
    }
    .kpi-change {
      font-size: 11px;
      color: hsl(140 50% 40%);
      margin: 0;
    }
    .dashboard-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }
    .dashboard-card {
      background: white;
      border: 1px solid hsl(215 20% 88%);
      border-radius: 10px;
      overflow: hidden;
    }
    .dashboard-card.wide {
      grid-column: span 2;
    }
    @media (max-width: 900px) {
      .kpi-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .dashboard-grid {
        grid-template-columns: 1fr;
      }
      .dashboard-card.wide {
        grid-column: span 1;
      }
    }
  `]
})
export class PortfolioDashboardComponent {
  constructor(public dataService: DataService) {}
}
