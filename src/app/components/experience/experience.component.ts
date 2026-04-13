import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Leaf, Droplets, Sparkles } from 'lucide-angular';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <section id="experience" class="py-24 bg-primary-cream overflow-hidden">
      <div class="container mx-auto px-6 md:px-12">
        <!-- Section 1: Craftsmanship -->
        <div class="flex flex-col lg:flex-row items-center gap-16 mb-32">
          <div class="lg:w-1/2 experience-text-1">
            <div class="flex items-center gap-3 mb-6">
              <lucide-icon [name]="Leaf" size="24" class="text-accent-gold"></lucide-icon>
              <span class="text-sm font-bold tracking-widest uppercase text-accent-gold">Our Philosophy</span>
            </div>
            <h2 class="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-8 leading-tight">
              Artisanal mastery in <br> every single scoop.
            </h2>
            <p class="text-gray-600 text-lg leading-relaxed mb-8">
              At Dar Ice Cream, we believe that the best flavors come from nature. That's why we source our ingredients directly from local Moroccan farms and premium international suppliers.
            </p>
            <div class="grid grid-cols-2 gap-8 mt-12">
              <div>
                <h4 class="text-2xl font-display font-bold mb-2">100%</h4>
                <p class="text-sm text-gray-500 font-medium uppercase tracking-wider">Natural Ingredients</p>
              </div>
              <div>
                <h4 class="text-2xl font-display font-bold mb-2">Fresh</h4>
                <p class="text-sm text-gray-500 font-medium uppercase tracking-wider">Daily Production</p>
              </div>
            </div>
          </div>
          <div class="lg:w-1/2 relative experience-image-1">
            <div class="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1557142046-c704a3adf364?q=80&w=1200&auto=format&fit=crop" 
                alt="Crafting Ice Cream" 
                class="w-full h-full object-cover scale-110 transition-transform duration-700"
                loading="lazy"
              >
            </div>
            <!-- Floating element -->
            <div class="absolute -bottom-10 -left-10 bg-white p-8 rounded-2xl shadow-xl max-w-xs border border-gray-100 experience-badge-1">
              <p class="text-gray-800 font-display italic text-lg leading-relaxed">
                "We don't just make ice cream; we craft memories of flavor."
              </p>
              <p class="mt-4 text-sm font-bold text-accent-gold uppercase tracking-widest">— Master Churner</p>
            </div>
          </div>
        </div>

        <!-- Section 2: Moroccan Inspiration -->
        <div class="flex flex-col lg:flex-row-reverse items-center gap-16">
          <div class="lg:w-1/2 experience-text-2">
            <div class="flex items-center gap-3 mb-6">
              <lucide-icon [name]="Sparkles" size="24" class="text-accent-gold"></lucide-icon>
              <span class="text-sm font-bold tracking-widest uppercase text-accent-gold">Our Roots</span>
            </div>
            <h2 class="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-8 leading-tight">
              Moroccan heritage, <br> contemporary soul.
            </h2>
            <p class="text-gray-600 text-lg leading-relaxed mb-8">
              From the bustling markets of Casablanca to the almond groves of the Atlas, our flavors are a love letter to Morocco. We blend traditional ingredients like Amlou and Orange Blossom with modern techniques.
            </p>
            <button class="flex items-center gap-3 text-gray-900 font-bold group border-b-2 border-accent-gold pb-1 w-fit transition-all hover:gap-5">
              Discover Our Story
              <lucide-icon [name]="Droplets" size="18" class="text-accent-gold group-hover:rotate-180 transition-transform"></lucide-icon>
            </button>
          </div>
          <div class="lg:w-1/2 relative experience-image-2">
            <div class="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1549395156-e0c1fe6fc7a5?q=80&w=1200&auto=format&fit=crop" 
                alt="Moroccan Inspiration" 
                class="w-full h-full object-cover scale-110 transition-transform duration-700"
                loading="lazy"
              >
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
export class ExperienceComponent implements OnInit {
  readonly Leaf = Leaf;
  readonly Droplets = Droplets;
  readonly Sparkles = Sparkles;

  ngOnInit() {
    this.initScrollAnimations();
  }

  initScrollAnimations() {
    // Left side content
    gsap.from('.experience-text-1', {
      x: -100,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.experience-text-1',
        start: 'top 80%',
      }
    });

    gsap.from('.experience-image-1', {
      x: 100,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.experience-image-1',
        start: 'top 80%',
      }
    });

    gsap.from('.experience-badge-1', {
      scale: 0.8,
      opacity: 0,
      duration: 1,
      delay: 0.5,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: '.experience-image-1',
        start: 'top 80%',
      }
    });

    // Right side content
    gsap.from('.experience-text-2', {
      x: 100,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.experience-text-2',
        start: 'top 80%',
      }
    });

    gsap.from('.experience-image-2', {
      x: -100,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.experience-image-2',
        start: 'top 80%',
      }
    });
  }
}
