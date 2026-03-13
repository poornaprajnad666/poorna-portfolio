import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed top-0 left-0 w-full z-50 flex justify-center transition-all duration-500 ease-in-out" 
         [ngClass]="{'pt-6': isScrolled, 'pt-0': !isScrolled}">
      <nav 
        class="bg-white shadow-xl transition-all duration-500 ease-in-out relative flex items-center" 
        [ngClass]="{
          'w-full rounded-none h-24': !isScrolled, 
          'w-[90%] md:w-[80%] rounded-full h-16 border border-slate-100/50': isScrolled
        }"
      >
        <div class="container mx-auto px-6 flex justify-between items-center">
          <a href="#" class="text-2xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
            Poorna Prajna
          </a>
          
          <div class="hidden md:flex space-x-8 items-center">
            <a href="#about" class="text-slate-700 hover:text-purple-600 font-medium transition-colors">About</a>
            <a href="#skills" class="text-slate-700 hover:text-purple-600 font-medium transition-colors">Skills</a>
            <a href="#experience" class="text-slate-700 hover:text-purple-600 font-medium transition-colors">Experience</a>
            <a href="#projects" class="text-slate-700 hover:text-purple-600 font-medium transition-colors">Projects</a>
            <a href="#contact" class="px-5 py-2.5 bg-purple-600 text-white rounded-full font-semibold hover:bg-purple-700 transition-all hover:shadow-lg hover:shadow-purple-200">
              Contact Me
            </a>
          </div>

          <!-- Mobile Menu Button -->
          <button class="md:hidden text-slate-800 focus:outline-none" (click)="toggleMenu()">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>

        <!-- Mobile Menu -->
        <div *ngIf="isMenuOpen" class="md:hidden bg-white border-t border-slate-100 px-6 py-4 flex flex-col space-y-4 shadow-xl rounded-b-3xl">
          <a href="#about" class="text-slate-700 hover:text-purple-600 font-medium" (click)="isMenuOpen = false">About</a>
          <a href="#skills" class="text-slate-700 hover:text-purple-600 font-medium" (click)="isMenuOpen = false">Skills</a>
          <a href="#experience" class="text-slate-700 hover:text-purple-600 font-medium" (click)="isMenuOpen = false">Experience</a>
          <a href="#projects" class="text-slate-700 hover:text-purple-600 font-medium" (click)="isMenuOpen = false">Projects</a>
          <a href="#contact" class="text-purple-600 font-bold" (click)="isMenuOpen = false">Contact Me</a>
        </div>
      </nav>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class NavbarComponent {
  isScrolled = false;
  isMenuOpen = false;

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.isScrolled = window.scrollY > 20;
      });
    }
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
