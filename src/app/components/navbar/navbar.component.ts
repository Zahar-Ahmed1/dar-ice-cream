import { Component, HostListener, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, Menu, X, ShoppingBag } from 'lucide-angular';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  template: `
    <nav 
      class="fixed top-0 left-0 w-full z-50 transition-all duration-300"
      [class.glass]="isScrolled()"
      [class.py-4]="!isScrolled()"
      [class.py-3]="isScrolled()"
      [class.shadow-sm]="isScrolled()"
    >
      <div class="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <!-- Logo -->
        <a routerLink="/" class="text-2xl font-display font-bold tracking-tight flex items-center gap-2">
          <span class="text-accent-gold">DAR</span>
          <span class="text-gray-900">ICE CREAM</span>
        </a>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center space-x-10">
          <a href="#flavors" (click)="scrollTo($event, 'flavors')" class="nav-link">Our Flavors</a>
          <a href="#experience" (click)="scrollTo($event, 'experience')" class="nav-link">The Experience</a>
          <a href="#location" (click)="scrollTo($event, 'location')" class="nav-link">Find Us</a>
          <button 
            (click)="dataService.orderNow()"
            class="bg-gray-900 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors flex items-center gap-2"
          >
            <lucide-icon [name]="ShoppingBag" size="18"></lucide-icon>
            Order Now
          </button>
        </div>

        <!-- Mobile Menu Toggle -->
        <button 
          class="md:hidden p-2 text-gray-900"
          (click)="toggleMenu()"
        >
          <lucide-icon [name]="isMenuOpen() ? X : Menu" size="28"></lucide-icon>
        </button>
      </div>

      <!-- Mobile Menu Overlay -->
      <div 
        class="fixed inset-0 bg-primary-cream z-40 md:hidden flex flex-col items-center justify-center space-y-8 transition-all duration-500 ease-in-out"
        [class.translate-x-0]="isMenuOpen()"
        [class.translate-x-full]="!isMenuOpen()"
      >
        <a href="#flavors" class="text-3xl font-display" (click)="scrollTo($event, 'flavors'); toggleMenu()">Our Flavors</a>
        <a href="#experience" class="text-3xl font-display" (click)="scrollTo($event, 'experience'); toggleMenu()">The Experience</a>
        <a href="#location" class="text-3xl font-display" (click)="scrollTo($event, 'location'); toggleMenu()">Find Us</a>
        <button class="bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-medium" (click)="dataService.orderNow(); toggleMenu()">
          Order Now
        </button>
      </div>
    </nav>
  `,
  styles: [`
    .nav-link {
      @apply text-gray-600 font-medium text-sm uppercase tracking-widest hover:text-accent-gold transition-colors relative cursor-pointer;
    }
    .nav-link::after {
      content: '';
      @apply absolute bottom-0 left-0 w-0 h-0.5 bg-accent-gold transition-all duration-300;
    }
    .nav-link:hover::after {
      @apply w-full;
    }
  `]
})
export class NavbarComponent {
  dataService = inject(DataService);
  isScrolled = signal(false);
  isMenuOpen = signal(false);
  
  readonly Menu = Menu;
  readonly X = X;
  readonly ShoppingBag = ShoppingBag;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }

  toggleMenu() {
    this.isMenuOpen.update(val => !val);
    if (this.isMenuOpen()) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }

  scrollTo(event: Event, id: string) {
    event.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
