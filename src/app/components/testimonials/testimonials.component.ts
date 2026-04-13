import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Review } from '../../models/data.models';
import { LucideAngularModule, Quote, Star, ChevronLeft, ChevronRight } from 'lucide-angular';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <section class="py-24 bg-white">
      <div class="container mx-auto px-6 md:px-12">
        <div class="text-center mb-16">
          <div class="flex items-center justify-center gap-1 mb-4">
            <lucide-icon *ngFor="let i of [1,2,3,4,5]" [name]="Star" size="18" class="text-accent-gold fill-accent-gold"></lucide-icon>
          </div>
          <h2 class="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6">Loved by Casablanca</h2>
          <p class="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto">
            Our customers are at the heart of everything we do. Here's what they have to say about their experience.
          </p>
        </div>

        <div class="relative max-w-4xl mx-auto">
          <!-- Quote Icon -->
          <div class="absolute -top-10 -left-10 text-primary-beige -z-10 opacity-50">
            <lucide-icon [name]="Quote" size="120" class="fill-primary-beige"></lucide-icon>
          </div>

          <!-- Testimonial Slider Container -->
          <div class="bg-primary-cream p-10 md:p-16 rounded-[3rem] shadow-xl border border-white/50 relative overflow-hidden min-h-[400px] flex items-center">
            <div 
              *ngFor="let review of reviews(); let i = index"
              class="transition-all duration-1000 ease-in-out absolute inset-0 p-10 md:p-16 flex flex-col justify-center"
              [class.opacity-100]="currentIndex() === i"
              [class.opacity-0]="currentIndex() !== i"
              [class.translate-x-0]="currentIndex() === i"
              [class.translate-x-full]="currentIndex() < i"
              [class.-translate-x-full]="currentIndex() > i"
              [class.pointer-events-none]="currentIndex() !== i"
            >
              <div class="flex flex-col items-center text-center">
                <img 
                  [src]="review.avatar" 
                  [alt]="review.author"
                  class="w-24 h-24 rounded-full border-4 border-white shadow-lg mb-8 object-cover"
                >
                <p class="text-2xl md:text-3xl font-display italic text-gray-800 leading-relaxed mb-8">
                  "{{ review.content }}"
                </p>
                <div>
                  <h4 class="text-xl font-bold text-gray-900">{{ review.author }}</h4>
                  <p class="text-accent-gold font-medium uppercase tracking-[0.2em] text-xs mt-1">Verified Customer</p>
                </div>
              </div>
            </div>

            <!-- Navigation Buttons -->
            <div class="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-6">
              <button 
                (click)="prev()"
                class="w-12 h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all hover:scale-110"
              >
                <lucide-icon [name]="ChevronLeft" size="20"></lucide-icon>
              </button>
              <div class="flex gap-2">
                <span 
                  *ngFor="let dot of reviews(); let i = index"
                  (click)="currentIndex.set(i)"
                  class="w-2 h-2 rounded-full cursor-pointer transition-all duration-300"
                  [class.bg-accent-gold]="currentIndex() === i"
                  [class.w-6]="currentIndex() === i"
                  [class.bg-gray-300]="currentIndex() !== i"
                ></span>
              </div>
              <button 
                (click)="next()"
                class="w-12 h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all hover:scale-110"
              >
                <lucide-icon [name]="ChevronRight" size="20"></lucide-icon>
              </button>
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
export class TestimonialsComponent implements OnInit, OnDestroy {
  private dataService = inject(DataService);
  
  readonly Star = Star;
  readonly Quote = Quote;
  readonly ChevronLeft = ChevronLeft;
  readonly ChevronRight = ChevronRight;
  
  reviews = signal<Review[]>(this.dataService.getReviews());
  currentIndex = signal(0);
  intervalId: any;

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    this.stopAutoSlide();
  }

  startAutoSlide() {
    this.intervalId = setInterval(() => {
      this.next();
    }, 6000);
  }

  stopAutoSlide() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  next() {
    this.currentIndex.update(val => (val + 1) % this.reviews().length);
  }

  prev() {
    this.currentIndex.update(val => (val - 1 + this.reviews().length) % this.reviews().length);
  }
}
