import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, MapPin, Phone, Clock, Navigation } from 'lucide-angular';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-location',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <section id="location" class="py-24 bg-white overflow-hidden">
      <div class="container mx-auto px-6 md:px-12">
        <div class="flex flex-col lg:flex-row items-center gap-20">
          <div class="lg:w-1/2">
            <h2 class="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-8">Visit our Shop in <span class="text-accent-gold">Casablanca</span></h2>
            <p class="text-gray-500 text-lg leading-relaxed mb-12">
              We're located in the heart of Gauthier, a vibrant neighborhood where tradition meets modern life. Come and experience our artisanal ice cream in a cozy and elegant setting.
            </p>

            <div class="space-y-10">
              <div class="flex items-start gap-6 group">
                <div class="w-14 h-14 rounded-2xl bg-primary-beige flex items-center justify-center text-accent-gold group-hover:bg-gray-900 group-hover:text-white transition-all duration-300">
                  <lucide-icon [name]="MapPin" size="24"></lucide-icon>
                </div>
                <div>
                  <h4 class="text-xl font-bold text-gray-900 mb-2">Our Address</h4>
                  <p class="text-gray-500">5 Rue Théophile Gauthier, Casablanca 20250</p>
                </div>
              </div>

              <div class="flex items-start gap-6 group">
                <div class="w-14 h-14 rounded-2xl bg-primary-beige flex items-center justify-center text-accent-gold group-hover:bg-gray-900 group-hover:text-white transition-all duration-300">
                  <lucide-icon [name]="Phone" size="24"></lucide-icon>
                </div>
                <div>
                  <h4 class="text-xl font-bold text-gray-900 mb-2">Contact Us</h4>
                  <p class="text-gray-500">+212 7 66 66 06 26</p>
                </div>
              </div>

              <div class="flex items-start gap-6 group">
                <div class="w-14 h-14 rounded-2xl bg-primary-beige flex items-center justify-center text-accent-gold group-hover:bg-gray-900 group-hover:text-white transition-all duration-300">
                  <lucide-icon [name]="Clock" size="24"></lucide-icon>
                </div>
                <div>
                  <h4 class="text-xl font-bold text-gray-900 mb-2">Opening Hours</h4>
                  <p class="text-gray-500">Monday — Sunday: 7:30 PM - 1:00 AM</p>
                </div>
              </div>
            </div>

            <button 
              (click)="dataService.getDirections()"
              class="mt-12 bg-gray-900 text-white px-10 py-5 rounded-full text-lg font-bold hover:scale-105 transition-transform duration-300 shadow-xl flex items-center gap-3"
            >
              Get Directions
              <lucide-icon [name]="Navigation" size="20"></lucide-icon>
            </button>
          </div>

          <div class="lg:w-1/2 w-full">
            <div class="aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-primary-cream">
              <!-- Placeholder for Google Map -->
              <div class="absolute inset-0 bg-primary-beige flex flex-col items-center justify-center text-center p-12">
                <div class="w-20 h-20 rounded-full bg-white flex items-center justify-center mb-8 shadow-md">
                  <lucide-icon [name]="MapPin" size="40" class="text-accent-gold"></lucide-icon>
                </div>
                <h3 class="text-3xl font-display font-bold text-gray-900 mb-4">Gauthier, Casablanca</h3>
                <p class="text-gray-500 max-w-sm mb-8">Visit us and taste the difference of artisanal craftsmanship.</p>
                <div class="w-full h-1 bg-gray-200/50 rounded-full overflow-hidden">
                  <div class="w-1/2 h-full bg-accent-gold rounded-full"></div>
                </div>
              </div>
              <!-- In a real app, you would use Google Maps Embed API or a library -->
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.8463560641263!2d-7.632420423438448!3d33.58334457333678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d2965476c3e3%3A0x6d5e1f7d54483a9!2s5%20Rue%20Th%C3%A9ophile%20Gauthier%2C%20Casablanca%2020250!5e0!3m2!1sen!2sma!4v1711900000000!5m2!1sen!2sma" 
                width="100%" 
                height="100%" 
                style="border:0; filter: grayscale(1) contrast(1.2) opacity(0.8);" 
                allowfullscreen="" 
                loading="lazy" 
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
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
export class LocationComponent {
  dataService = inject(DataService);
  readonly MapPin = MapPin;
  readonly Phone = Phone;
  readonly Clock = Clock;
  readonly Navigation = Navigation;
}
