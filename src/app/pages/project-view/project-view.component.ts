import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-project-view',
  template: `
    <div class="project-view">
      <div class="breadcrumb">
        <a routerLink="/projects">מימון פרויקטים</a>
        <span>/</span>
        <span>פרטי פרויקט</span>
      </div>

      <div class="project-header">
        <div>
          <h1>{{ project.name }}</h1>
          <p class="subtitle">{{ project.client }} | {{ project.type }}</p>
        </div>
        <span class="status-badge" [class]="project.status">{{ project.status }}</span>
      </div>

      <div class="project-grid">
        <div class="info-card">
          <h3>פרטי הפרויקט</h3>
          <div class="info-row"><span>סכום מבוקש</span><strong>{{ project.amount | number:'1.0-0' }} מיליון ₪</strong></div>
          <div class="info-row"><span>תקופה</span><strong>36 חודשים</strong></div>
          <div class="info-row"><span>סוג מימון</span><strong>{{ project.type }}</strong></div>
          <div class="info-row"><span>תאריך פתיחה</span><strong>01.10.2024</strong></div>
          <div class="info-row"><span>צפי סיום</span><strong>30.09.2027</strong></div>
        </div>

        <div class="info-card">
          <h3>התקדמות</h3>
          <div class="progress-ring">
            <svg viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(215 20% 90%)" stroke-width="10"/>
              <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(28 90% 55%)" stroke-width="10"
                      stroke-dasharray="314" [attr.stroke-dashoffset]="314 - (314 * project.progress / 100)"
                      stroke-linecap="round" transform="rotate(-90 60 60)"/>
            </svg>
            <div class="progress-text">{{ project.progress }}%</div>
          </div>
          <div class="progress-steps">
            <div class="step done">הגשת בקשה</div>
            <div class="step done">בדיקת אשראי</div>
            <div class="step active">אישור ועדה</div>
            <div class="step">חתימת הסכם</div>
            <div class="step">משיכת אשראי</div>
          </div>
        </div>

        <div class="info-card wide">
          <h3>מסמכים נדרשים</h3>
          <div class="docs-list">
            <div class="doc-item" *ngFor="let doc of documents">
              <span class="doc-name">{{ doc.name }}</span>
              <span class="doc-status" [class.done]="doc.done">{{ doc.done ? '✓ הועלה' : 'ממתין' }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .project-view { max-width: 900px; }
    .breadcrumb { display: flex; align-items: center; gap: 8px; margin-bottom: 20px; font-size: 13px; color: hsl(215 15% 45%); }
    .breadcrumb a { color: hsl(218 55% 22%); text-decoration: none; }
    .breadcrumb a:hover { text-decoration: underline; }
    .project-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; }
    .project-header h1 { font-size: 22px; font-weight: 600; margin: 0 0 4px; }
    .subtitle { margin: 0; color: hsl(215 15% 45%); font-size: 13px; }
    .status-badge { padding: 4px 12px; border-radius: 6px; font-size: 12px; font-weight: 500; }
    .status-badge.active { background: hsl(145 60% 95%); color: hsl(145 60% 35%); }
    .status-badge.pending { background: hsl(38 90% 95%); color: hsl(38 80% 40%); }
    .status-badge.completed { background: hsl(215 20% 95%); color: hsl(215 15% 45%); }
    .project-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .info-card { background: white; border: 1px solid hsl(215 20% 88%); border-radius: 8px; padding: 20px; }
    .info-card.wide { grid-column: 1 / -1; }
    .info-card h3 { font-size: 14px; font-weight: 600; margin: 0 0 16px; color: hsl(220 30% 15%); }
    .info-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid hsl(215 20% 92%); font-size: 13px; }
    .info-row:last-child { border-bottom: none; }
    .info-row span { color: hsl(215 15% 45%); }
    .progress-ring { position: relative; width: 120px; height: 120px; margin: 0 auto 16px; }
    .progress-ring svg { width: 100%; height: 100%; }
    .progress-text { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 24px; font-weight: 700; color: hsl(220 30% 15%); }
    .progress-steps { display: flex; flex-direction: column; gap: 8px; }
    .step { padding: 8px 12px; border-radius: 6px; font-size: 12px; background: hsl(215 20% 95%); color: hsl(215 15% 45%); }
    .step.done { background: hsl(145 60% 95%); color: hsl(145 60% 35%); }
    .step.active { background: hsl(28 90% 95%); color: hsl(28 80% 35%); font-weight: 500; }
    .docs-list { display: flex; flex-direction: column; gap: 8px; }
    .doc-item { display: flex; justify-content: space-between; padding: 10px 12px; border: 1px solid hsl(215 20% 88%); border-radius: 6px; font-size: 13px; }
    .doc-status { font-size: 12px; color: hsl(215 15% 45%); }
    .doc-status.done { color: hsl(145 60% 35%); font-weight: 500; }
  `]
})
export class ProjectViewComponent implements OnInit {
  project = {
    name: 'מימון פרויקט מגורים — רמת גן',
    client: 'א.י.נ.ה הolding בע״מ',
    type: 'נדל"ן מגורים',
    amount: 45,
    status: 'active',
    progress: 65
  };

  documents = [
    { name: 'תיק כלכלי', done: true },
    { name: 'אישור ועדת הכספים', done: true },
    { name: 'חוות דעת שמאי', done: true },
    { name: 'בדיקת נאמנות', done: false },
    { name: 'אישור פיקוח על הבנקאות', done: false },
    { name: 'הסכם ערבות', done: false },
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    console.log('Project ID:', id);
  }
}
