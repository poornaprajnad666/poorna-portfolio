import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-projects',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="projects" class="py-24 bg-slate-50">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Featured <span class="text-purple-600">Projects</span></h2>
          <div class="w-20 h-1.5 bg-purple-600 mx-auto rounded-full"></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div *ngFor="let project of projects" class="group bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl transition-all duration-500 flex flex-col">
            <div class="relative h-60 overflow-hidden bg-purple-100 flex items-center justify-center">
              <!-- Animated Placeholder for Project Graphic -->
              <div class="text-6xl group-hover:scale-125 transition-transform duration-500">{{project.icon}}</div>
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span class="text-white font-bold">{{project.tech}}</span>
              </div>
            </div>
            
            <div class="p-8 flex-grow">
              <h3 class="text-2xl font-bold text-slate-900 mb-3 group-hover:text-purple-600 transition-colors">{{project.title}}</h3>
              <p class="text-slate-600 mb-6 leading-relaxed">
                {{project.description}}
              </p>
              <div class="flex flex-wrap gap-2 mb-8">
                <span *ngFor="let tag of project.tags" class="px-2.5 py-1 bg-purple-50 text-purple-600 text-xs font-bold rounded-lg uppercase">
                  {{tag}}
                </span>
              </div>
              <div class="mt-auto pt-6 border-t border-slate-50 flex justify-between items-center text-sm font-bold">
                <a href="#" class="text-slate-900 hover:text-purple-600 transition-colors">View Details →</a>
                <a href="#" class="text-purple-600 bg-purple-50 px-4 py-2 rounded-xl hover:bg-purple-600 hover:text-white transition-all">Live Demo</a>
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
export class ProjectsComponent {
    projects = [
        {
            title: 'File Management System',
            description: 'A scalable document management system with hierarchical folders, cabinet organization, and high-performance server-side data tables.',
            tags: ['Angular 20', 'Tailwind', 'Docker', 'ag-Grid'],
            tech: 'SaaS / Enterprise',
            icon: '📁'
        },
        {
            title: 'Event Management Platform',
            description: 'A robust platform with JWT auth, OTP verification, and real-time WebSocket messaging for high-concurrency event registration.',
            tags: ['Angular 19', 'WS', 'Razorpay', 'JWT'],
            tech: 'Authentication / Real-time',
            icon: '🎭'
        },
        {
            title: 'ETL Data Migration',
            description: 'Performance-tuned Quarkus APIs for extracting legacy data and migrating to AWS RDS with high accuracy and parallel throughput.',
            tags: ['Quarkus', 'Java', 'AWS RDS', 'PostgreSQL'],
            tech: 'Backend / Data',
            icon: '⚙️'
        }
    ];
}
