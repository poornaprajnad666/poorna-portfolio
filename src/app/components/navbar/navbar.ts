import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed top-0 left-0 w-full z-50 flex justify-center transition-all duration-700 ease-in-out" 
         [ngClass]="{'pt-6': isScrolled, 'pt-0': !isScrolled}">
      <nav 
        class="bg-white shadow-2xl transition-all duration-700 ease-in-out relative flex items-center overflow-hidden" 
        [ngClass]="{
          'w-full rounded-none h-24 border-transparent': !isScrolled, 
          'w-[92%] md:w-[80%] rounded-full h-16 border border-slate-200/50': isScrolled
        }"
      >
        <div class="container mx-auto px-8 flex justify-between items-center w-full transition-all duration-500">
          <a href="#" class="text-2xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent transition-transform duration-500" [ngClass]="{'scale-90': isScrolled}">
            Poorna Prajna
          </a>
          
          <div class="hidden md:flex space-x-8 items-center">
            <a href="#about" class="text-slate-700 hover:text-purple-600 font-medium transition-colors text-sm uppercase tracking-wider">About</a>
            <a href="#skills" class="text-slate-700 hover:text-purple-600 font-medium transition-colors text-sm uppercase tracking-wider">Skills</a>
            <a href="#experience" class="text-slate-700 hover:text-purple-600 font-medium transition-colors text-sm uppercase tracking-wider">Experience</a>
            <a href="#projects" class="text-slate-700 hover:text-purple-600 font-medium transition-colors text-sm uppercase tracking-wider">Projects</a>
            <a href="#contact" class="px-6 py-2.5 bg-purple-600 text-white rounded-full font-bold hover:bg-purple-700 transition-all hover:shadow-lg hover:shadow-purple-200 text-sm">
              Contact Me
            </a>
          </div>

          <!-- Mobile Menu Button -->
          <button class="md:hidden text-slate-800 focus:outline-none p-2" (click)="toggleMenu()">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-7 h-7">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>

        <!-- Mobile Menu -->
        <div *ngIf="isMenuOpen" class="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 px-6 py-6 flex flex-col space-y-4 shadow-xl rounded-b-3xl">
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

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
