import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, signal, computed } from '@angular/core';

type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

@Component({
  selector: 'app-happy-customers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './happy-customers.html',
  styleUrl: './happy-customers.css',
})
export class HappyCustomersComponent implements OnInit, OnDestroy {
  readonly testimonials: Testimonial[] = [
    {
      name: 'Bastien Thomas',
      role: 'Chef',
      quote:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
      name: 'Aiko Nakamura',
      role: 'Food Critic',
      quote:
        'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    },
    {
      name: 'David Miller',
      role: 'Regular Guest',
      quote:
        'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    },
  ];

  readonly currentIndex = signal(0);
  readonly active = computed<Testimonial>(() => this.testimonials[this.currentIndex()]);

  private autoplayId: number | null = null;

  ngOnInit(): void {
    this.startAutoplay();
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
  }

  next(): void {
    const nextIndex = (this.currentIndex() + 1) % this.testimonials.length;
    this.currentIndex.set(nextIndex);
  }

  prev(): void {
    const nextIndex =
      (this.currentIndex() - 1 + this.testimonials.length) % this.testimonials.length;
    this.currentIndex.set(nextIndex);
  }

  private startAutoplay(): void {
    this.stopAutoplay();
    this.autoplayId = window.setInterval(() => {
      this.next();
    }, 7000);
  }

  private stopAutoplay(): void {
    if (this.autoplayId !== null) {
      window.clearInterval(this.autoplayId);
      this.autoplayId = null;
    }
  }
}

