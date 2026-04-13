import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { MenuComponent } from '../../components/menu/menu.component';
import { ExperienceComponent } from '../../components/experience/experience.component';
import { TestimonialsComponent } from '../../components/testimonials/testimonials.component';
import { GalleryComponent } from '../../components/gallery/gallery.component';
import { LocationComponent } from '../../components/location/location.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { FlavorOfTheMonthComponent } from '../../components/menu/flavor-of-the-month.component';
import AOS from 'aos';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroComponent,
    MenuComponent,
    FlavorOfTheMonthComponent,
    ExperienceComponent,
    TestimonialsComponent,
    GalleryComponent,
    LocationComponent,
    FooterComponent
  ],
  template: `
    <div class="relative min-h-screen bg-primary-cream overflow-x-hidden">
      <!-- Sticky Navbar -->
      <app-navbar></app-navbar>

      <!-- Main Content -->
      <main>
        <!-- Hero Section -->
        <app-hero></app-hero>

        <!-- Our Flavors Section -->
        <app-menu></app-menu>

        <!-- Flavor of the Month (Bonus Feature) -->
        <app-flavor-of-the-month></app-flavor-of-the-month>

        <!-- The Experience Section -->
        <app-experience></app-experience>

        <!-- Customer Reviews Section -->
        <app-testimonials></app-testimonials>

        <!-- Gallery Section -->
        <app-gallery></app-gallery>

        <!-- Location Section -->
        <app-location></app-location>
      </main>

      <!-- Footer -->
      <app-footer></app-footer>

      <!-- Scroll-to-top Floating Button (Mobile) -->
      <button 
        (click)="scrollToTop()"
        class="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-accent-gold text-white shadow-2xl flex items-center justify-center md:hidden"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class HomeComponent implements OnInit {
  ngOnInit() {
    AOS.init({
      duration: 1000,
      easing: 'ease-out-cubic',
      once: false,
      mirror: true,
      offset: 100
    });
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
