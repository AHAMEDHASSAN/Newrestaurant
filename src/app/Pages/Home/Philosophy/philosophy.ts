import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-philosophy',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './philosophy.html',
  styleUrl: './philosophy.css'
})
export class PhilosophyComponent implements AfterViewInit, OnDestroy {
  @ViewChild('philosophySection', { static: true })
  philosophySection!: ElementRef<HTMLElement>;

  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    // Fallback: في حالة المتصفح ما يدعم IntersectionObserver
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      this.philosophySection.nativeElement.classList.add('animate-images');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.philosophySection.nativeElement.classList.add('animate-images');
            this.observer?.unobserve(this.philosophySection.nativeElement);
          }
        });
      },
      {
        threshold: 0.3,
      }
    );

    this.observer.observe(this.philosophySection.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
