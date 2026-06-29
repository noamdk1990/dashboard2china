import { Component, Input } from '@angular/core';
import { UpcomingMaturity } from '../../../models/client.model';

@Component({
  selector: 'app-upcoming-maturities',
  template: `
    <div class="maturities">
      <h4 class="section-title">פירעונות קרובים — 30 יום הקרובים</h4>
      <table>
        <thead>
          <tr><th>לקוח</th><th>סוג הלוואה</th><th>יתרה</th><th>תאריך פירעון</th></tr>
        </thead>
        <tbody>
          <tr *ngFor="let m of maturities">
            <td>{{m.clientName}}</td>
            <td>{{m.loanType}}</td>
            <td class="amount">{{format(m.balance)}}</td>
            <td class="date">{{m.maturityDate}}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .maturities { background: white; border: 1px solid hsl(215 20% 88%); border-radius: 10px; padding: 16px; }
    .section-title { font-size: 13px; font-weight: 600; color: hsl(220 30% 15%); margin: 0 0 12px; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th { text-align: right; padding: 8px 12px; background: hsl(220 20% 98%); color: hsl(215 15% 45%); font-weight: 500; font-size: 11px; border-bottom: 1px solid hsl(215 20% 92%); }
    td { padding: 8px 12px; border-bottom: 1px solid hsl(215 20% 94%); color: hsl(220 20% 25%); }
    tr:last-child td { border-bottom: none; }
    .amount { font-weight: 600; direction: ltr; text-align: left; }
    .date { color: hsl(28 80% 45%); font-weight: 500; }
    tr:hover td { background: hsl(220 20% 98%); }
  `]
})
export class UpcomingMaturitiesComponent {
  @Input() maturities: UpcomingMaturity[] = [];

  format(n: number): string {
    return '₪' + (n / 1e6).toFixed(1) + 'M';
  }
}
