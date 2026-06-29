import { Component } from '@angular/core';

@Component({
  selector: 'app-not-found',
  template: `
    <div class="not-found">
      <div class="code">404</div>
      <h1>העמוד לא נמצא</h1>
      <p>הנתיב המבוקש אינו קיים במערכת.</p>
      <a routerLink="/" class="home-link">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>
        </svg>
        חזרה לדף הבית
      </a>
    </div>
  `,
  styles: [`
    .not-found {
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      min-height: 60vh; text-align: center;
    }
    .code { font-size: 80px; font-weight: 200; color: hsl(215 20% 88%); letter-spacing: -3px; line-height: 1; }
    h1 { font-size: 16px; font-weight: 500; color: hsl(220 30% 15%); margin: 16px 0 6px; }
    p { font-size: 13px; color: hsl(215 15% 45%); margin: 0 0 20px; }
    .home-link {
      display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px;
      border-radius: 8px; background: hsl(220 20% 96%); border: 1px solid hsl(215 20% 88%);
      color: hsl(220 30% 15%); font-size: 13px; font-weight: 500; text-decoration: none;
    }
    .home-link:hover { background: hsl(220 20% 92%); }
  `]
})
export class NotFoundComponent {}
