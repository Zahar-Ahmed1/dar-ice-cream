import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { LucideAngularModule, Sparkles, Heart } from 'lucide-angular';

@Component({
  selector: 'app-flavor-of-the-month',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <section class="py-24 bg-gray-900 text-white relative overflow-hidden">
      <!-- Decorative Elements -->
      <div class="absolute top-0 right-0 w-96 h-96 bg-accent-gold/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
      <div class="absolute bottom-0 left-0 w-96 h-96 bg-pastel-pink/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2"></div>

      <div class="container mx-auto px-6 md:px-12 relative z-10">
        <div class="flex flex-col lg:flex-row items-center gap-20">
          <div class="lg:w-1/2" data-aos="fade-right">
            <div class="flex items-center gap-3 mb-6">
              <div class="bg-accent-gold p-2 rounded-lg">
                <lucide-icon [name]="Sparkles" size="20" class="text-gray-900"></lucide-icon>
              </div>
              <span class="text-sm font-bold tracking-[0.3em] uppercase text-accent-gold">Exclusive Selection</span>
            </div>
            
            <h2 class="text-5xl md:text-7xl font-display font-bold mb-8 leading-tight">
              Flavor of the <br> <span class="text-accent-gold">Month</span>
            </h2>
            
            <p class="text-gray-400 text-xl leading-relaxed mb-12">
              Every month, we craft a limited-edition flavor that pushes the boundaries of traditional ice cream. This month, we present a true Moroccan masterpiece.
            </p>

            <div class="bg-white/5 backdrop-blur-md p-10 rounded-[2rem] border border-white/10">
              <h3 class="text-3xl font-display font-bold mb-4">{{ flavor().name }}</h3>
              <p class="text-gray-400 mb-8 leading-relaxed">{{ flavor().description }}</p>
              
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 rounded-full bg-accent-gold/20 flex items-center justify-center text-accent-gold">
                    <lucide-icon [name]="Heart" size="24"></lucide-icon>
                  </div>
                  <span class="font-bold text-xl">45 MAD</span>
                </div>
                <button 
                  (click)="dataService.orderNow()"
                  class="bg-white text-gray-900 px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform"
                >
                  Try it Now
                </button>
              </div>
            </div>
          </div>

          <div class="lg:w-1/2 relative" data-aos="zoom-in">
            <div class="relative z-10 aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white/10">
              <img 
                [src]="flavor().image" 
                [alt]="flavor().name"
                class="w-full h-full object-cover"
                loading="lazy"
              >
            </div>
            <!-- Animated Badge -->
            <div class="absolute -top-10 -right-10 w-40 h-40 bg-accent-gold rounded-full flex items-center justify-center text-gray-900 font-bold text-center p-6 shadow-2xl animate-bounce">
              <span class="text-sm uppercase tracking-widest leading-tight">Limited <br> Edition</span>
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
export class FlavorOfTheMonthComponent {
  dataService = inject(DataService);
  flavor = signal(this.dataService.getFlavorOfTheMonth());
  
  readonly Sparkles = Sparkles;
  readonly Heart = Heart;
}
