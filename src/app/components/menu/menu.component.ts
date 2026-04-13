import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Flavor } from '../../models/data.models';
import { LucideAngularModule, Plus, Info } from 'lucide-angular';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <section id="flavors" class="py-24 bg-white">
      <div class="container mx-auto px-6 md:px-12">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div class="max-w-2xl">
            <h2 class="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6">Our Artisanal <br> <span class="text-accent-gold">Flavors</span></h2>
            <p class="text-gray-600 text-lg md:text-xl leading-relaxed">
              We take pride in our selection of flavors, ranging from timeless classics to bold Moroccan inspirations. Every scoop is a celebration of quality.
            </p>
          </div>
          
          <div class="flex flex-wrap gap-4">
            <button 
              *ngFor="let category of categories"
              (click)="selectedCategory.set(category)"
              class="px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 border shadow-sm hover:shadow-md"
              [class.bg-gray-900]="selectedCategory() === category"
              [class.text-white]="selectedCategory() === category"
              [class.bg-white]="selectedCategory() !== category"
              [class.text-gray-600]="selectedCategory() !== category"
              [class.border-gray-200]="selectedCategory() !== category"
              [class.border-transparent]="selectedCategory() === category"
            >
              {{ category }}
            </button>
          </div>
        </div>

        <!-- Flavor Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div 
            *ngFor="let flavor of filteredFlavors(); let i = index"
            class="group relative bg-primary-beige rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flavor-card"
            [attr.data-aos]="'fade-up'"
            [attr.data-aos-delay]="i * 100"
          >
            <!-- Image Wrapper -->
            <div class="relative aspect-square overflow-hidden">
              <img 
                [src]="flavor.image" 
                [alt]="flavor.name"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              >
              <!-- Overlay -->
              <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
                <button class="bg-white text-gray-900 p-4 rounded-full shadow-lg hover:scale-110 transition-transform">
                  <lucide-icon [name]="Plus" size="24"></lucide-icon>
                </button>
                <button class="bg-white/20 backdrop-blur text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform border border-white/30">
                  <lucide-icon [name]="Info" size="24"></lucide-icon>
                </button>
              </div>
            </div>

            <!-- Content -->
            <div class="p-8">
              <div class="flex items-center gap-2 mb-3">
                <span class="w-2 h-2 rounded-full" [style.background-color]="flavor.color"></span>
                <span class="text-[10px] uppercase tracking-widest font-bold text-gray-400">{{ flavor.category }}</span>
              </div>
              <h3 class="text-2xl font-display font-bold text-gray-900 mb-2">{{ flavor.name }}</h3>
              <p class="text-gray-500 line-clamp-2 text-sm leading-relaxed mb-6">{{ flavor.description }}</p>
              
              <div class="flex items-center justify-between">
                <span class="text-xl font-bold text-gray-900">35 MAD</span>
                <button 
                  (click)="dataService.orderNow()"
                  class="text-gray-900 font-bold text-sm underline-offset-4 hover:underline transition-all"
                >
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .flavor-card {
      transition-timing-function: cubic-bezier(0.23, 1, 0.32, 1);
    }
  `]
})
export class MenuComponent {
  dataService = inject(DataService);
  
  readonly Plus = Plus;
  readonly Info = Info;
  
  categories = ['All', 'Classic', 'Moroccan-inspired'];
  selectedCategory = signal('All');
  
  flavors = signal<Flavor[]>(this.dataService.getFlavors());
  
  filteredFlavors() {
    const category = this.selectedCategory();
    if (category === 'All') return this.flavors();
    return this.flavors().filter(f => f.category === category);
  }
}
