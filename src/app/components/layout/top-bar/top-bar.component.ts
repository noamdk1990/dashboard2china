import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../../../services/data.service';

@Component({
  selector: 'app-top-bar',
  template: `
    <header class="top-bar">
      <div class="search-area">
        <div class="search-box">
          <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="סניף (3 ספרות)"
            [(ngModel)]="branchSearch"
            (keydown.enter)="handleSearch()"
            class="search-input small"
          />
          <span class="separator">/</span>
          <input
            type="text"
            placeholder="חשבון (6 ספרות)"
            [(ngModel)]="accountSearch"
            (keydown.enter)="handleSearch()"
            class="search-input"
          />
          <button class="search-btn" (click)="handleSearch()">חפש</button>
        </div>
      </div>

      <div class="actions">
        <button class="icon-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
        </button>
        <div class="avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .top-bar {
      height: 56px;
      border-bottom: 1px solid hsl(215 20% 88%);
      background: white;
      display: flex;
      align-items: center;
      padding: 0 16px;
      gap: 16px;
      position: sticky;
      top: 0;
      z-index: 30;
    }
    .search-area {
      flex: 1;
      display: flex;
      align-items: center;
    }
    .search-box {
      display: flex;
      align-items: center;
      gap: 8px;
      background: hsl(215 20% 93%);
      border-radius: 8px;
      padding: 4px 12px;
    }
    .search-icon {
      width: 16px;
      height: 16px;
      color: hsl(215 15% 45%);
      flex-shrink: 0;
    }
    .search-input {
      height: 32px;
      width: 130px;
      border: none;
      background: transparent;
      font-size: 13px;
      font-family: inherit;
      outline: none;
      color: hsl(220 30% 15%);
    }
    .search-input.small {
      width: 100px;
    }
    .search-input::placeholder {
      color: hsl(215 15% 55%);
    }
    .separator {
      color: hsl(215 20% 80%);
      font-size: 13px;
    }
    .search-btn {
      height: 28px;
      padding: 0 12px;
      border: none;
      background: transparent;
      color: hsl(218 55% 22%);
      font-size: 13px;
      font-family: inherit;
      font-weight: 500;
      cursor: pointer;
      border-radius: 4px;
      transition: background 0.15s;
    }
    .search-btn:hover {
      background: hsl(215 20% 85%);
    }
    .actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .icon-btn {
      width: 36px;
      height: 36px;
      border: none;
      background: transparent;
      color: hsl(215 15% 45%);
      cursor: pointer;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.15s;
    }
    .icon-btn:hover {
      background: hsl(215 20% 93%);
    }
    .icon-btn svg {
      width: 18px;
      height: 18px;
    }
    .avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: hsl(218 55% 22%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
    }
    .avatar svg {
      width: 16px;
      height: 16px;
    }
  `]
})
export class TopBarComponent {
  branchSearch = '';
  accountSearch = '';

  constructor(private router: Router, private dataService: DataService) {}

  handleSearch(): void {
    const found = this.dataService.clients.find(
      c =>
        (this.branchSearch === '' || c.branch.includes(this.branchSearch)) &&
        (this.accountSearch === '' || c.account.includes(this.accountSearch))
    );
    if (found) {
      this.router.navigate(['/client', found.id]);
    }
  }
}
