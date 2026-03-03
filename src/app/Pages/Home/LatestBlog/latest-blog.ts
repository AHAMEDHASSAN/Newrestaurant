import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, ViewChild, signal } from '@angular/core';

type BlogPost = {
  tag: string;
  title: string;
  excerpt: string;
  image: string;
};

@Component({
  selector: 'app-latest-blog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './latest-blog.html',
  styleUrl: './latest-blog.css',
})
export class LatestBlogComponent implements AfterViewInit {
  @ViewChild('blogSection') blogSection!: ElementRef<HTMLElement>;
  readonly isVisible = signal(false);

  readonly posts: BlogPost[] = [
    {
      tag: 'Insight',
      title: 'Learn About Sashimi, The Fresh Japanese Delicacy',
      excerpt:
        'Discover how top chefs select, slice, and present sashimi to highlight the pure flavor of the fish.',
      image: 'sashimi1.png',
    },
    {
      tag: 'Insight',
      title: '7 Japanese Dishes You Should Try, That Aren’t Sushi',
      excerpt:
        'From crispy tempura to soulful udon, explore comforting Japanese plates beyond the classic sushi rolls.',
      image: 'sashimi2.png',
    },
    {
      tag: 'Insight',
      title: 'Everything You Need to Know About Ramen',
      excerpt:
        'Broth, noodles, toppings—learn what makes a perfect bowl of ramen and how to choose your favorite style.',
      image: 'sashimi3.png',
    },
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
          observer.unobserve(this.blogSection.nativeElement);
        }
      },
      {
        threshold: 0.4,
      }
    );

    observer.observe(this.blogSection.nativeElement);
  }
}

