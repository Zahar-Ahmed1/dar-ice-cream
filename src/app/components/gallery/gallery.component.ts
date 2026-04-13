import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Instagram, Maximize2 } from 'lucide-angular';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <section class="py-24 bg-primary-beige overflow-hidden">
      <div class="container mx-auto px-6 md:px-12">
        <div class="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div class="max-w-xl">
            <h2 class="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6">Visual Feast</h2>
            <p class="text-gray-600 text-lg md:text-xl">
              Take a peek at our artisanal creations and the moments we share in Casablanca.
            </p>
          </div>
          <button class="bg-white text-gray-900 px-8 py-4 rounded-full font-bold shadow-lg hover:bg-gray-900 hover:text-white transition-all flex items-center gap-3 group">
            Follow @DarIceCream
            <lucide-icon [name]="Instagram" size="20" class="group-hover:rotate-12 transition-transform"></lucide-icon>
          </button>
        </div>

        <!-- Bento Grid Layout -->
        <div class="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-6 h-[800px]">
          <!-- Item 1 (Large) -->
          <div class="col-span-2 row-span-2 group relative overflow-hidden rounded-[2rem] shadow-2xl gallery-item">
            <img 
              src="https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1200&auto=format&fit=crop" 
              alt="Gallery 1" 
              class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              loading="lazy"
            >
            <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <lucide-icon [name]="Maximize2" size="48" class="text-white opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0"></lucide-icon>
            </div>
          </div>

          <!-- Item 2 -->
          <div class="col-span-1 row-span-1 group relative overflow-hidden rounded-[2rem] shadow-xl gallery-item">
            <img 
              src="https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?q=80&w=600&auto=format&fit=crop" 
              alt="Gallery 2" 
              class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              loading="lazy"
            >
            <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <lucide-icon [name]="Maximize2" size="32" class="text-white"></lucide-icon>
            </div>
          </div>

          <!-- Item 3 -->
          <div class="col-span-1 row-span-1 group relative overflow-hidden rounded-[2rem] shadow-xl gallery-item">
            <img 
              src="https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=600&auto=format&fit=crop" 
              alt="Gallery 3" 
              class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              loading="lazy"
            >
            <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <lucide-icon [name]="Maximize2" size="32" class="text-white"></lucide-icon>
            </div>
          </div>

          <!-- Item 4 (Horizontal) -->
          <div class="col-span-2 row-span-1 group relative overflow-hidden rounded-[2rem] shadow-xl gallery-item">
            <img 
              src="https://images.unsplash.com/photo-1534706936160-d5ee67737049?q=80&w=1200&auto=format&fit=crop" 
              alt="Gallery 4" 
              class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              loading="lazy"
            >
            <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <lucide-icon [name]="Maximize2" size="48" class="text-white"></lucide-icon>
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
export class GalleryComponent {
  readonly Instagram = Instagram;
  readonly Maximize2 = Maximize2;
}
