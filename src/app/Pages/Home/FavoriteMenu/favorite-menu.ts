import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, ViewChild, signal } from '@angular/core';

@Component({
  selector: 'app-favorite-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './favorite-menu.html',
  styleUrl: './favorite-menu.css'
})
export class FavoriteMenuComponent implements AfterViewInit {
  @ViewChild('menuSection') menuSection!: ElementRef;
  isVisible = signal(false);

  ngAfterViewInit() {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.isVisible.set(true);
          observer.unobserve(this.menuSection.nativeElement);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(this.menuSection.nativeElement);
  }
  featuredDishes = [
    {
      name: 'Tonkotsu Ramen',
      price: 'EG 100',
      image: 'japanese-ramen.png',
      description: 'Rich pork bone broth with tender chashu pork, soft-boiled egg, and green onions.'
    },
    {
      name: 'Okusawa Package',
      price: 'EG 125',
      image: 'sushi-set-nigiri-and-rolls.png',
      description: 'A premium selection of master-crafted nigiri and specialty sushi rolls.'
    },
    {
      name: 'Tuna Sashimi',
      price: 'EG 90',
      image: 'sashimi.png',
      description: 'Fresh, melt-in-your-mouth bluefin tuna slices with traditional accompaniments.'
    }
  ];
}
