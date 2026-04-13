import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Instagram, Facebook, Twitter, Mail, ArrowUp } from 'lucide-angular';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <footer class="bg-gray-900 text-white pt-24 pb-12">
      <div class="container mx-auto px-6 md:px-12">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <!-- Logo and About -->
          <div class="col-span-1 lg:col-span-1">
            <a routerLink="/" class="text-3xl font-display font-bold tracking-tight flex items-center gap-2 mb-8">
              <span class="text-accent-gold">DAR</span>
              <span>ICE CREAM</span>
            </a>
            <p class="text-gray-400 text-lg leading-relaxed mb-8">
              Artisanal ice cream brand based in Casablanca, reimagining Moroccan flavors with contemporary craftsmanship.
            </p>
            <div class="flex items-center gap-6">
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                <lucide-icon [name]="Instagram" size="24"></lucide-icon>
              </a>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                <lucide-icon [name]="Facebook" size="24"></lucide-icon>
              </a>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                <lucide-icon [name]="Twitter" size="24"></lucide-icon>
              </a>
            </div>
          </div>

          <!-- Quick Links -->
          <div class="col-span-1">
            <h4 class="text-xl font-bold mb-8 font-display">Quick Links</h4>
            <ul class="space-y-4">
              <li><a href="#flavors" class="text-gray-400 hover:text-accent-gold transition-colors">Our Flavors</a></li>
              <li><a href="#experience" class="text-gray-400 hover:text-accent-gold transition-colors">The Experience</a></li>
              <li><a href="#location" class="text-gray-400 hover:text-accent-gold transition-colors">Find Us</a></li>
              <li><a href="#" class="text-gray-400 hover:text-accent-gold transition-colors">Order Online</a></li>
              <li><a href="#" class="text-gray-400 hover:text-accent-gold transition-colors">Flavor of the Month</a></li>
            </ul>
          </div>

          <!-- Contact -->
          <div class="col-span-1">
            <h4 class="text-xl font-bold mb-8 font-display">Contact Us</h4>
            <ul class="space-y-4 text-gray-400">
              <li class="flex items-start gap-4">
                <span class="text-accent-gold font-bold">A:</span>
                5 Rue Théophile Gauthier, <br> Casablanca 20250
              </li>
              <li class="flex items-center gap-4">
                <span class="text-accent-gold font-bold">T:</span>
                +212 7 66 66 06 26
              </li>
              <li class="flex items-center gap-4">
                <span class="text-accent-gold font-bold">E:</span>
                hello&#64;daricecream.com
              </li>
            </ul>
          </div>

          <!-- Newsletter -->
          <div class="col-span-1 lg:col-span-1">
            <h4 class="text-xl font-bold mb-8 font-display">Stay Updated</h4>
            <p class="text-gray-400 mb-6">Join our newsletter to receive updates on new flavors and special offers.</p>
            <form class="relative group">
              <input 
                type="email" 
                placeholder="Your email address"
                class="w-full bg-gray-800 border-b border-gray-700 py-4 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-accent-gold transition-all"
              >
              <button type="submit" class="absolute right-0 top-1/2 -translate-y-1/2 text-accent-gold hover:scale-110 transition-transform">
                <lucide-icon [name]="Mail" size="24"></lucide-icon>
              </button>
            </form>
          </div>
        </div>

        <!-- Footer Bottom -->
        <div class="border-t border-gray-800 pt-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <p class="text-gray-500 text-sm">
            &copy; 2024 Dar Ice Cream. All rights reserved. Made with love in Casablanca.
          </p>
          <div class="flex items-center gap-8 text-gray-500 text-sm">
            <a href="#" class="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" class="hover:text-white transition-colors">Terms of Service</a>
            <button (click)="scrollToTop()" class="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center hover:bg-white hover:text-gray-900 transition-all hover:scale-110">
              <lucide-icon [name]="ArrowUp" size="20"></lucide-icon>
            </button>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class FooterComponent {
  readonly Instagram = Instagram;
  readonly Facebook = Facebook;
  readonly Twitter = Twitter;
  readonly Mail = Mail;
  readonly ArrowUp = ArrowUp;

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
