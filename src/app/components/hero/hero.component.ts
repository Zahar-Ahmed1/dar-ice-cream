import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, ArrowDown, MapPin, ExternalLink } from 'lucide-angular';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DataService } from '../../services/data.service';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <section class="relative h-screen flex items-center justify-center overflow-hidden bg-primary-beige">
      <!-- Background Image with Parallax -->
      <div class="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=2000&auto=format&fit=crop" 
          alt="Artisanal Ice Cream" 
          class="w-full h-full object-cover opacity-80 hero-image"
          loading="eager"
        >
        <div class="absolute inset-0 bg-gradient-to-b from-transparent via-primary-cream/40 to-primary-cream"></div>
      </div>

      <!-- Hero Content -->
      <div class="container mx-auto px-6 md:px-12 relative z-10 text-center">
        <div class="overflow-hidden mb-4">
          <p class="hero-subtitle text-accent-gold font-medium tracking-[0.3em] uppercase text-sm md:text-base opacity-0 translate-y-full">
            Artisanal Excellence since 2024
          </p>
        </div>
        
        <div class="overflow-hidden mb-8">
          <h1 class="hero-title text-5xl md:text-8xl font-display font-black text-gray-900 leading-tight opacity-0 translate-y-full">
            Authentic Moroccan <br> flavors, reimagined.
          </h1>
        </div>

        <div class="flex flex-col md:flex-row items-center justify-center gap-6 mt-12 opacity-0 hero-ctas translate-y-10">
          <button 
            (click)="scrollToFlavors()"
            class="bg-gray-900 text-white px-10 py-5 rounded-full text-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-xl flex items-center gap-3 group"
          >
            View Menu
            <lucide-icon [name]="ArrowDown" size="20" class="group-hover:translate-y-1 transition-transform"></lucide-icon>
          </button>
          
          <button 
            (click)="dataService.orderNow()"
            class="bg-white/80 backdrop-blur text-gray-900 px-10 py-5 rounded-full text-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-lg border border-gray-100 flex items-center gap-3 group"
          >
            Order Now
            <lucide-icon [name]="ExternalLink" size="20" class="group-hover:rotate-45 transition-transform"></lucide-icon>
          </button>
        </div>

        <!-- Location Badge -->
        <div 
          (click)="scrollToLocation()"
          class="absolute bottom-10 left-1/2 -translate-x-1/2 md:left-auto md:right-12 md:translate-x-0 flex items-center gap-3 bg-white/40 backdrop-blur-sm p-3 px-5 rounded-full border border-white/20 shadow-sm opacity-0 hero-location translate-y-10 cursor-pointer hover:bg-white/60 transition-colors"
        >
          <lucide-icon [name]="MapPin" size="18" class="text-accent-gold"></lucide-icon>
          <span class="text-sm font-medium text-gray-800">Casablanca, Morocco</span>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 scroll-indicator">
        <span class="text-[10px] uppercase tracking-widest font-bold text-gray-500">Scroll</span>
        <div class="w-px h-16 bg-gradient-to-b from-accent-gold to-transparent"></div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class HeroComponent implements OnInit {
  dataService = inject(DataService);
  readonly ArrowDown = ArrowDown;
  readonly MapPin = MapPin;
  readonly ExternalLink = ExternalLink;

  ngOnInit() {
    this.initAnimations();
  }

  scrollToFlavors() {
    document.getElementById('flavors')?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToLocation() {
    document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' });
  }

  initAnimations() {
    const tl = gsap.timeline();

    tl.to('.hero-subtitle', {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power4.out'
    })
    .to('.hero-title', {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: 'power4.out'
    }, '-=0.6')
    .to('.hero-ctas', {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power4.out'
    }, '-=0.8')
    .to('.hero-location', {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power4.out'
    }, '-=0.8')
    .to('.scroll-indicator', {
      opacity: 1,
      duration: 1,
      ease: 'power2.inOut'
    }, '-=0.5');

    // Parallax Effect
    gsap.to('.hero-image', {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: 'section',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }
}
