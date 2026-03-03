import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, ViewChild, signal } from '@angular/core';

type GalleryItem = {
  src: string;
  alt: string;
};

@Component({
  selector: 'app-sashimi-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sashimi-gallery.html',
  styleUrl: './sashimi-gallery.css',
})
export class SashimiGalleryComponent implements AfterViewInit {
  @ViewChild('gallerySection') gallerySection!: ElementRef<HTMLElement>;

  readonly isVisible = signal(false);

  readonly items: GalleryItem[] = [
    { src: 'JapaneseSashimi4.jpg', alt: 'Chef plating Japanese dish' },
    { src: 'JapaneseSashimi3.jpg', alt: 'Nigiri plate with citrus garnish' },
    { src: 'JapaneseSashimi1.jpg', alt: 'Assorted sashimi over ice' },
    { src: 'JapaneseSashimi2.jpg', alt: 'Shrimp tempura close up' },
    { src: 'JapaneseSashimi5.jpg', alt: 'Sushi bar interior' },
    { src: 'JapaneseSashimi6.jpg', alt: 'Chefs working in open kitchen' },
    { src: 'JapaneseSashimi7.jpg', alt: 'Bowl of noodles being lifted' },
  ];

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      this.isVisible.set(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.isVisible.set(true);
          observer.unobserve(this.gallerySection.nativeElement);
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(this.gallerySection.nativeElement);
  }
}
