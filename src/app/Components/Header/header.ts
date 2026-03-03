import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnDestroy, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements AfterViewInit, OnDestroy {
  isMenuOpen = false;
  activeCategory: string | null = null;
  isMegaMenuOpenMobile = false;
  activeSection = signal<string>('home');
  private observer: IntersectionObserver | null = null;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    if (!this.isMenuOpen) {
      this.activeCategory = null;
      this.isMegaMenuOpenMobile = false;
    }
  }

  toggleMegaMenuMobile(event: Event) {
    if (window.innerWidth <= 991) {
      event.preventDefault();
      this.isMegaMenuOpenMobile = !this.isMegaMenuOpenMobile;
    }
  }

  toggleCategory(category: string) {
    if (window.innerWidth <= 991) {
      this.activeCategory = this.activeCategory === category ? null : category;
    }
  }

  ngAfterViewInit() {
    this.setupIntersectionObserver();
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  private setupIntersectionObserver() {
    const options = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.activeSection.set(entry.target.id);
        }
      });
    }, options);

    const sections = ['home', 'favorites', 'about', 'menu', 'testimonials', 'blog', 'gallery', 'reservation', 'contact'];
    sections.forEach(id => {
      const element = document.getElementById(id);
      if (element) {
        this.observer?.observe(element);
      }
    });
  }
}
