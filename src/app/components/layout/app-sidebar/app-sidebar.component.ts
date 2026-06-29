import { Component } from '@angular/core';

interface NavItem {
  title: string;
  url: string;
  icon: string;
}

interface DashboardLink {
  title: string;
  url: string;
}

@Component({
  selector: 'app-sidebar',
  template: `
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="logo-box">
          <svg class="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 21h18M5 21V7l8-4 8 4v14"/>
            <path d="M12 11v6M8 13v4M16 13v4"/>
          </svg>
        </div>
        <div>
          <h2 class="logo-title">מזרחי-טפחות</h2>
          <p class="logo-subtitle">פורטל RM תאגידי</p>
        </div>
      </div>

      <div class="sidebar-section">
        <div class="section-label">ניווט ראשי</div>
        <nav class="nav-menu">
          <a *ngFor="let item of navItems"
             [routerLink]="item.url"
             routerLinkActive="active"
             [routerLinkActiveOptions]="{exact: item.url === '/'}"
             class="nav-item">
            <span class="nav-icon" [innerHTML]="getIcon(item.icon)"></span>
            <span>{{ item.title }}</span>
          </a>
        </nav>
      </div>

      <div class="sidebar-section">
        <div class="section-label">דשבורדים</div>
        <nav class="nav-menu">
          <a *ngFor="let item of dashboardLinks"
             [href]="item.url"
             target="_blank"
             rel="noopener noreferrer"
             class="nav-item external">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            <span>{{ item.title }}</span>
          </a>
        </nav>
      </div>

      <div class="sidebar-section">
        <div class="section-label">מדדים מהירים</div>
        <div class="metrics">
          <div class="metric-card">
            <div class="metric-header">
              <svg class="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                <polyline points="17 6 23 6 23 12"/>
              </svg>
              <span class="metric-label">RoRWA תיק</span>
            </div>
            <p class="metric-value accent">2.92%</p>
          </div>
          <div class="metric-card">
            <div class="metric-label">לקוחות פעילים</div>
            <p class="metric-value">42</p>
          </div>
        </div>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 260px;
      min-height: 100vh;
      background: hsl(218 55% 18%);
      color: hsl(215 20% 90%);
      display: flex;
      flex-direction: column;
      flex-shrink: 0;
      overflow-y: auto;
    }
    .sidebar-header {
      padding: 16px;
      border-bottom: 1px solid hsl(218 40% 30%);
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .logo-box {
      width: 40px;
      height: 40px;
      border-radius: 8px;
      background: hsl(28 90% 55%);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .logo-icon {
      width: 24px;
      height: 24px;
      color: white;
    }
    .logo-title {
      font-size: 14px;
      font-weight: 700;
      color: hsl(215 20% 90%);
      margin: 0;
    }
    .logo-subtitle {
      font-size: 11px;
      color: hsl(215 20% 60%);
      margin: 0;
    }
    .sidebar-section {
      padding: 16px 12px;
    }
    .section-label {
      font-size: 11px;
      font-weight: 500;
      color: hsl(215 20% 55%);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
      padding: 0 8px;
    }
    .nav-menu {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .nav-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border-radius: 6px;
      color: hsl(215 20% 90%);
      font-size: 13px;
      transition: background 0.15s;
      cursor: pointer;
      text-decoration: none;
    }
    .nav-item:hover {
      background: hsl(218 45% 28% / 0.5);
    }
    .nav-item.active {
      background: hsl(218 45% 28%);
      color: hsl(215 20% 95%);
      font-weight: 500;
    }
    .nav-item.external {
      color: hsl(215 20% 75%);
    }
    .nav-icon {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
      opacity: 0.7;
    }
    .metrics {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 0 4px;
    }
    .metric-card {
      background: hsl(218 45% 28% / 0.3);
      border-radius: 8px;
      padding: 12px;
    }
    .metric-header {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 4px;
    }
    .metric-icon {
      width: 14px;
      height: 14px;
      color: hsl(215 20% 60%);
    }
    .metric-label {
      font-size: 11px;
      color: hsl(215 20% 60%);
    }
    .metric-value {
      font-size: 20px;
      font-weight: 700;
      color: hsl(215 20% 90%);
      margin: 0;
    }
    .metric-value.accent {
      color: hsl(28 90% 55%);
    }
  `]
})
export class AppSidebarComponent {
  navItems: NavItem[] = [
    { title: 'תמונת התיק', url: '/', icon: 'chart' },
    { title: 'מימון פרויקטים', url: '/projects', icon: 'briefcase' },
    { title: 'חיפוש לקוח', url: '/search', icon: 'search' }
  ];

  dashboardLinks: DashboardLink[] = [
    { title: 'ניתוח הכנסות רותם', url: '#' },
    { title: 'התפתחות תיק האשראי והריביות', url: '#' },
    { title: 'מדד הנאמנות', url: '#' },
    { title: 'CRM סקטור עסקים', url: '#' },
    { title: 'מעיין', url: '#' }
  ];

  getIcon(name: string): string {
    const icons: Record<string, string> = {
      chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
      briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>',
      search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>'
    };
    return icons[name] || '';
  }
}
