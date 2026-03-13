import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar';
import { HeroComponent } from './components/hero/hero';
import { SkillsComponent } from './components/skills/skills';
import { ExperienceComponent } from './components/experience/experience';
import { ProjectsComponent } from './components/projects/projects';
import { AwardsComponent } from './components/awards/awards';
import { ContactComponent } from './components/contact/contact';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    AwardsComponent,
    ContactComponent
  ],
  template: `
    <div class="min-h-screen">
      <app-navbar></app-navbar>
      
      <main>
        <app-hero></app-hero>
        
        <div id="about" class="py-24 bg-white border-y border-slate-50">
          <div class="container mx-auto px-6">
            <div class="max-w-4xl mx-auto text-center">
              <h2 class="text-3xl md:text-5xl font-bold text-slate-900 mb-8">Passionate about <span class="text-purple-600">Enterprise Solutions</span></h2>
              <p class="text-xl text-slate-600 leading-relaxed mb-8">
                With 2+ years of hands-on experience building enterprise-grade Angular applications, I deliver scalable SaaS solutions that combine visual excellence with technical robustness.
              </p>
              <div class="flex flex-wrap justify-center gap-6 text-slate-500 font-medium">
                <span class="flex items-center gap-2">📍 Bangalore, India</span>
                <span class="flex items-center gap-2">🚀 Frontend Specialist</span>
                <span class="flex items-center gap-2">🎓 B.E. Info Science</span>
              </div>
            </div>
          </div>
        </div>

        <app-skills></app-skills>
        <app-experience></app-experience>
        <app-projects></app-projects>
        <app-awards></app-awards>
        <app-contact></app-contact>
      </main>

      <footer class="py-12 bg-white border-t border-slate-100">
        <div class="container mx-auto px-6 text-center">
          <p class="text-slate-500 font-medium">© {{currentYear}} Poorna Prajna D. Built with Angular & Tailwind.</p>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class App {
  currentYear = new Date().getFullYear();
}
