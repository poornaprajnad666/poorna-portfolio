import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="py-24 bg-slate-50">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Technical <span class="text-purple-600">Arsenal</span></h2>
          <div class="w-20 h-1.5 bg-purple-600 mx-auto rounded-full"></div>
          <p class="mt-6 text-slate-600 max-w-2xl mx-auto">
            A comprehensive overview of the technologies and tools I leverage to build enterprise-grade software solutions.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div *ngFor="let category of skillCategories" class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div class="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 mb-6">
              <ng-container [ngSwitch]="category.title">
                <!-- Frontend Icon -->
                <svg *ngSwitchCase="'Frontend'" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect width="20" height="14" x="2" y="3" rx="2" ry="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>
                </svg>
                <!-- Backend Icon -->
                <svg *ngSwitchCase="'Backend'" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>
                </svg>
                <!-- Tools Icon -->
                <svg *ngSwitchCase="'Tools & DevOps'" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>
                </svg>
                <!-- AI Icon -->
                <svg *ngSwitchCase="'AI & Automation'" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>
                </svg>
              </ng-container>
            </div>
            <h3 class="text-xl font-bold text-slate-800 mb-4">{{category.title}}</h3>
            <div class="flex flex-wrap gap-2">
              <span *ngFor="let skill of category.skills" class="px-3 py-1 bg-slate-50 text-slate-600 text-sm font-medium rounded-lg border border-slate-100 hover:border-purple-200 hover:text-purple-600 transition-colors">
                {{skill}}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class SkillsComponent {
  skillCategories = [
    {
      title: 'Frontend',
      skills: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SCSS', 'Tailwind CSS', 'Angular Material', 'RxJS', 'ag-Grid']
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Spring Boot', 'Quarkus', 'RESTful APIs', 'SQL', 'MongoDB', 'Hibernate', 'JPA']
    },
    {
      title: 'Tools & DevOps',
      skills: ['Git', 'GitHub', 'Docker', 'GCP', 'AWS', 'CI/CD']
    },
    {
      title: 'AI & Automation',
      skills: ['n8n', 'Cursor AI', 'ChatGPT', 'Gemini AI', 'Antigravity', 'Stitch']
    }
  ];
}
