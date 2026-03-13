import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule],
    template: `
    <section id="contact" class="py-24 bg-slate-50">
      <div class="container mx-auto px-6">
        <div class="max-w-6xl mx-auto bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100 flex flex-col lg:flex-row">
          
          <!-- Contact Info -->
          <div class="lg:w-2/5 bg-purple-600 p-12 md:p-16 text-white flex flex-col justify-between">
            <div>
              <h2 class="text-4xl font-extrabold mb-6">Let's <span class="text-purple-200">Connect</span></h2>
              <p class="text-purple-100 mb-12 opacity-90 leading-relaxed">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>
              
              <div class="space-y-8">
                <div class="flex items-center gap-6">
                  <div class="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                    <span class="text-xl">📧</span>
                  </div>
                  <div>
                    <p class="text-purple-200 text-sm font-bold uppercase tracking-wider">Email Me</p>
                    <p class="text-white font-medium">poornaprajnad13&#64;gmail.com</p>
                  </div>
                </div>
                
                <div class="flex items-center gap-6">
                  <div class="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                    <span class="text-xl">📍</span>
                  </div>
                  <div>
                    <p class="text-purple-200 text-sm font-bold uppercase tracking-wider">Location</p>
                    <p class="text-white font-medium">Bangalore, India</p>
                  </div>
                </div>

                <div class="flex items-center gap-6">
                  <div class="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                    <span class="text-xl">🔗</span>
                  </div>
                  <div>
                    <p class="text-purple-200 text-sm font-bold uppercase tracking-wider">Socials</p>
                    <div class="flex gap-4 mt-1">
                      <a href="#" class="hover:text-purple-200 transition-colors underline">LinkedIn</a>
                      <a href="#" class="hover:text-purple-200 transition-colors underline">GitHub</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-12 pt-12 border-t border-white/10 hidden lg:block">
              <p class="text-purple-200 text-sm italic">"Delivering scalable SaaS solutions with ownership."</p>
            </div>
          </div>

          <!-- Form -->
          <div class="lg:w-3/5 p-12 md:p-16">
            <h3 class="text-2xl font-bold text-slate-800 mb-8">Send a Message</h3>
            <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="space-y-2">
                  <label class="text-sm font-bold text-slate-700">Name</label>
                  <input type="text" formControlName="name" class="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-purple-600 focus:bg-white transition-all outline-none" placeholder="John Doe">
                </div>
                <div class="space-y-2">
                  <label class="text-sm font-bold text-slate-700">Email</label>
                  <input type="email" formControlName="email" class="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-purple-600 focus:bg-white transition-all outline-none" placeholder="john@example.com">
                </div>
              </div>
              
              <div class="space-y-2">
                <label class="text-sm font-bold text-slate-700">Subject</label>
                <input type="text" formControlName="subject" class="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-purple-600 focus:bg-white transition-all outline-none" placeholder="Project Inquiry">
              </div>

              <div class="space-y-2">
                <label class="text-sm font-bold text-slate-700">Message / Feedback</label>
                <textarea formControlName="message" rows="5" class="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-purple-600 focus:bg-white transition-all outline-none resize-none" placeholder="How can I help you?"></textarea>
              </div>

              <button type="submit" [disabled]="contactForm.invalid || isSubmitting" class="w-full py-4 bg-purple-600 text-white rounded-2xl font-bold text-lg hover:bg-purple-700 transition-all shadow-lg shadow-purple-200 disabled:opacity-50 disabled:shadow-none flex items-center justify-center gap-2">
                <span>{{ isSubmitting ? 'Sending...' : 'Send Message' }}</span>
                <span *ngIf="!isSubmitting">↗️</span>
              </button>
            </form>

            <div *ngIf="submitSuccess" class="mt-6 p-4 bg-green-50 text-green-700 rounded-xl border border-green-100 flex items-center gap-3 animate-bounce">
               <span>✅</span>
               <p class="font-medium">Thank you! Your message has been sent successfully.</p>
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
export class ContactComponent {
    contactForm: FormGroup;
    isSubmitting = false;
    submitSuccess = false;

    constructor(private fb: FormBuilder) {
        this.contactForm = this.fb.group({
            name: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            subject: ['', Validators.required],
            message: ['', [Validators.required, Validators.minLength(10)]]
        });
    }

    onSubmit() {
        if (this.contactForm.valid) {
            this.isSubmitting = true;
            // Simulate API call
            setTimeout(() => {
                this.isSubmitting = false;
                this.submitSuccess = true;
                this.contactForm.reset();
                setTimeout(() => this.submitSuccess = false, 5000);
            }, 1500);
        }
    }
}
