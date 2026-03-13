import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-awards',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section class="py-24 bg-white overflow-hidden">
      <div class="container mx-auto px-6">
        <div class="bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 rounded-[3rem] p-12 md:p-20 text-white relative">
          <!-- Decorative Glow -->
          <div class="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
          
          <div class="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 class="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">Honors & <span class="text-purple-300">Awards</span></h2>
              <p class="text-purple-100 text-lg mb-12 opacity-80 leading-relaxed">
                Recognition for excellence in software development, leadership, and overall contribution to the professional and academic community.
              </p>
              
              <div class="space-y-8">
                <div *ngFor="let award of awards" class="flex gap-6 items-start">
                  <div class="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center shrink-0 border border-white/20">
                    <span class="text-3xl">{{award.icon}}</span>
                  </div>
                  <div>
                    <h4 class="text-xl font-bold mb-1">{{award.title}}</h4>
                    <p class="text-purple-200 text-sm opacity-80 mb-2">{{award.org}} | {{award.date}}</p>
                    <p class="text-white/70 text-sm italic">{{award.desc}}</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="relative">
              <div class="aspect-square bg-white/5 rounded-full border border-white/10 flex items-center justify-center animate-spin-slow">
                 <div class="absolute top-0 left-1/2 h-full -translate-x-1/2 flex flex-col justify-between py-10">
                    <div class="w-12 h-12 bg-purple-400 rounded-full blur-xl"></div>
                    <div class="w-12 h-12 bg-indigo-400 rounded-full blur-xl"></div>
                 </div>
              </div>
              <div class="absolute inset-0 flex items-center justify-center">
                 <div class="text-[12rem] opacity-20 filter grayscale invert select-none">🏆</div>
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
    @keyframes spin-slow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .animate-spin-slow {
      animation: spin-slow 20s linear infinite;
    }
  `]
})
export class AwardsComponent {
    awards = [
        {
            title: 'Recognition Award',
            org: 'IBCN 2025',
            date: 'July 2025',
            icon: '🥇',
            desc: 'Significant contribution to the Event Management Application for Hilton Multi-Park, Bangalore.'
        },
        {
            title: 'Best Outgoing Student',
            org: 'Vidyavardhaka College',
            date: 'March 2018',
            icon: '🎓',
            desc: 'Awarded for overall excellence in academics, leadership, and sports.'
        }
    ];
}
