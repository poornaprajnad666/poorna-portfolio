import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-hero',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section class="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      <!-- Background Decorative Elements -->
      <div class="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-100 rounded-full blur-3xl opacity-50 animate-pulse"></div>
      <div class="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-purple-50 rounded-full blur-3xl opacity-60"></div>

      <div class="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
        <div class="md:w-3/5 text-center md:text-left">
          <span class="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-purple-700 uppercase bg-purple-100 rounded-full">
            Available for Opportunities
          </span>
          <h1 class="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
            Building Seamless <span class="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Digital Experiences</span>
          </h1>
          <p class="text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed">
            I'm <span class="font-bold text-slate-800">Poorna Prajna D</span>, a Frontend Developer specializing in enterprise-grade Angular applications and high-performance SaaS solutions.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href="#projects" class="px-8 py-4 bg-purple-600 text-white rounded-xl font-bold text-lg hover:bg-purple-700 transition-all hover:shadow-xl hover:shadow-purple-200 text-center">
              View My Work
            </a>
            <a href="#contact" class="px-8 py-4 border-2 border-slate-200 text-slate-700 rounded-xl font-bold text-lg hover:border-purple-600 hover:text-purple-600 transition-all text-center">
              Let's Talk
            </a>
          </div>

          <div class="mt-12 flex items-center justify-center md:justify-start gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
            <span class="font-medium text-slate-500 uppercase tracking-widest text-xs">Tech Stack</span>
            <div class="flex gap-6">
              <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/angularjs/angularjs-original.svg" alt="Angular" class="w-8 h-8">
              <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg" alt="TypeScript" class="w-8 h-8">
              <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" alt="NodeJS" class="w-8 h-8">
              <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind" class="w-8 h-8">
            </div>
          </div>
        </div>

        <div class="md:w-2/5 relative">
          <div class="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
             <!-- Glass Orb Decoration -->
            <div class="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-full blur-2xl transform scale-110 animate-pulse"></div>
            <div class="relative w-full h-full bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-white flex items-center justify-center group">
               <div class="text-8xl group-hover:scale-110 transition-transform duration-500">👨‍💻</div>
               <!-- Interactive Overlay -->
               <div class="absolute inset-0 bg-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div class="bg-white/90 p-4 rounded-lg shadow-lg relative -bottom-10 group-hover:bottom-0 transition-all">
                    <p class="text-purple-600 font-bold text-sm">Frontend Specialist</p>
                  </div>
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
export class HeroComponent { }
