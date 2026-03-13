import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-experience',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="experience" class="py-24 bg-white">
      <div class="container mx-auto px-6">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-4">
          <div>
            <h2 class="text-3xl md:text-5xl font-bold text-slate-900">Professional <span class="text-purple-600">Journey</span></h2>
            <p class="mt-4 text-slate-600">My path from a trainee to delivering enterprise-grade software.</p>
          </div>
          <a href="#" class="text-purple-600 font-bold hover:underline">Download Full Resume →</a>
        </div>

        <div class="space-y-12">
          <div *ngFor="let exp of experiences; let i = index" class="relative pl-8 md:pl-0 border-l-2 border-purple-100 md:border-l-0">
             <!-- Desktop Timeline Line -->
             <div class="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-purple-100 -translate-x-1/2" *ngIf="i < experiences.length - 1"></div>
             
             <div class="flex flex-col md:flex-row items-start md:items-center gap-8 relative">
                <!-- Timeline Dot -->
                <div class="absolute left-[-9px] md:left-1/2 top-4 w-4 h-4 bg-purple-600 rounded-full border-4 border-white md:-translate-x-1/2 z-10"></div>
                
                <!-- Left Side (Title & Company) -->
                <div [ngClass]="{'md:text-right': i % 2 === 0, 'md:order-last md:text-left': i % 2 !== 0}" class="md:w-1/2">
                   <h3 class="text-2xl font-bold text-slate-900">{{exp.role}}</h3>
                   <p class="text-purple-600 font-bold text-lg mb-2">{{exp.company}}</p>
                   <span class="inline-block px-3 py-1 bg-slate-100 text-slate-500 text-xs font-bold rounded-md uppercase tracking-wider">
                     {{exp.period}}
                   </span>
                </div>

                <!-- Right Side (Details) -->
                <div [ngClass]="{'md:text-left': i % 2 === 0, 'md:text-right': i % 2 !== 0}" class="md:w-1/2 bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-purple-200 transition-colors">
                   <ul class="text-slate-600 space-y-3">
                     <li *ngFor="let point of exp.points" class="flex gap-2" [ngClass]="{'md:flex-row-reverse': i % 2 !== 0 && i % 2 !== 0}">
                        <span class="text-purple-600 shrink-0 mt-1.5">•</span>
                        <span>{{point}}</span>
                     </li>
                   </ul>
                </div>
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
export class ExperienceComponent {
    experiences = [
        {
            role: 'Software Engineer I',
            company: 'Think N Solutions Software Pvt. Ltd.',
            period: 'May 2024 – Present',
            points: [
                'Developing scalable document management systems using Angular 20 and RxJS.',
                'Integrating AG Grid with server-side pagination and custom cell renderers.',
                'Building secure event management platforms with JWT and RBAC.',
                'Optimizing app performance (TTI) by 35% through lazy loading and OnPush strategy.'
            ]
        },
        {
            role: 'Software Development Trainee',
            company: 'Think N Solutions Software Pvt. Ltd.',
            period: 'Dec 2023 – May 2024',
            points: [
                'Developed ToDo and Book Store applications using Angular and AG Grid.',
                'Built Employee Management systems using Spring Boot and Hibernate.',
                'Designed and managed relational databases with SQL optimization.',
                'Learned enterprise patterns for secure token-based authentication (JWT).'
            ]
        }
    ];
}
