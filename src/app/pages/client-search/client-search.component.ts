import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { Client } from '../../models/client.model';

@Component({
  selector: 'app-client-search',
  template: `
    <div class="search-page">
      <div class="page-header">
        <div>
          <h1 class="page-title">חיפוש לקוח</h1>
          <p class="page-subtitle">חפש לקוחות לפי סניף, חשבון, או שם חברה</p>
        </div>
      </div>

      <div class="search-box">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          type="text"
          placeholder="חפש לפי שם חברה, ח.פ., סניף או חשבון..."
          [(ngModel)]="searchTerm"
          (input)="onSearch()"
          class="search-input"
        />
      </div>

      <div class="results-table" *ngIf="filteredClients.length > 0">
        <table>
          <thead>
            <tr>
              <th>שם החברה</th>
              <th>ח.פ.</th>
              <th>סניף / חשבון</th>
              <th>מגזר</th>
              <th>יתרת אשראי</th>
              <th>RoRWA</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let client of filteredClients" (click)="goToClient(client.id)" class="clickable">
              <td><strong>{{ client.name }}</strong></td>
              <td>{{ client.companyId }}</td>
              <td>{{ client.branch }} / {{ client.account }}</td>
              <td>{{ client.sector }}</td>
              <td>{{ formatCurrency(client.balanceSheetCredit) }}</td>
              <td><span class="tag" [class.good]="client.rorwa >= 2">{{ client.rorwa }}%</span></td>
              <td>
                <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="empty-state" *ngIf="filteredClients.length === 0 && searchTerm">
        <p>לא נמצאו תוצאות לחיפוש "{{ searchTerm }}"</p>
      </div>
    </div>
  `,
  styles: [`
    .search-page { max-width: 1200px; }
    .page-header { margin-bottom: 24px; }
    .page-title { font-size: 22px; font-weight: 700; margin: 0 0 4px; color: hsl(220 30% 15%); }
    .page-subtitle { font-size: 13px; color: hsl(215 15% 45%); margin: 0; }
    .search-box {
      display: flex;
      align-items: center;
      gap: 10px;
      background: white;
      border: 1px solid hsl(215 20% 88%);
      border-radius: 10px;
      padding: 12px 16px;
      margin-bottom: 24px;
    }
    .search-icon { width: 18px; height: 18px; color: hsl(215 15% 45%); flex-shrink: 0; }
    .search-input {
      flex: 1;
      border: none;
      background: transparent;
      font-size: 14px;
      font-family: inherit;
      outline: none;
      color: hsl(220 30% 15%);
    }
    .search-input::placeholder { color: hsl(215 15% 55%); }
    .results-table {
      background: white;
      border: 1px solid hsl(215 20% 88%);
      border-radius: 10px;
      overflow: hidden;
    }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 12px 16px; text-align: right; font-size: 13px; }
    th { background: hsl(220 23% 97%); font-weight: 600; color: hsl(215 15% 35%); border-bottom: 1px solid hsl(215 20% 88%); }
    td { border-bottom: 1px solid hsl(215 20% 93%); color: hsl(220 30% 20%); }
    tr.clickable { cursor: pointer; transition: background 0.15s; }
    tr.clickable:hover { background: hsl(220 23% 97%); }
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
    .arrow { width: 16px; height: 16px; color: hsl(215 15% 55%); }
    .empty-state {
      text-align: center;
      padding: 48px;
      color: hsl(215 15% 45%);
    }
  `]
})
export class ClientSearchComponent {
  searchTerm = '';
  filteredClients: Client[] = [];

  constructor(private dataService: DataService, private router: Router) {
    this.filteredClients = this.dataService.clients;
  }

  onSearch(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredClients = this.dataService.clients.filter(c =>
      c.name.toLowerCase().includes(term) ||
      c.companyId.includes(term) ||
      c.branch.includes(term) ||
      c.account.includes(term) ||
      c.sector.toLowerCase().includes(term)
    );
  }

  goToClient(id: string): void {
    this.router.navigate(['/client', id]);
  }

  formatCurrency(value: number): string {
    return '₪' + (value / 1_000_000).toFixed(1) + 'M';
  }
}
