import { Component } from '@angular/core';

@Component({
  selector: 'app-layout',
  template: `
    <div class="app-shell">
      <app-sidebar></app-sidebar>
      <div class="main-area">
        <app-top-bar></app-top-bar>
        <main class="content">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .app-shell {
      display: flex;
      min-height: 100vh;
      width: 100%;
    }
    .main-area {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .content {
      flex: 1;
      padding: 24px;
      overflow: auto;
    }
  `]
})
export class AppLayoutComponent {}
