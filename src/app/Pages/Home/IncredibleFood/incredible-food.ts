import { CommonModule } from '@angular/common';
import {
    AfterViewInit,
    Component,
    ElementRef,
    ViewChild,
    computed,
    signal,
} from '@angular/core';
import { CountUpDirective } from '../../../directives/count-up.directive';

type MenuItem = {
  name: string;
  price?: string;
  image?: string;
};

type MenuSection = {
  title: string;
  items: MenuItem[];
};

type Category = {
  id: string;
  label: string;
  helper?: string;
};

type MenuType = 'japanese' | 'chinese';

@Component({
  selector: 'app-incredible-food',
  standalone: true,
  imports: [CommonModule, CountUpDirective],
  templateUrl: './incredible-food.html',
  styleUrl: './incredible-food.css',
})
export class IncredibleFoodComponent implements AfterViewInit {
  @ViewChild('incredibleSection') incredibleSection!: ElementRef<HTMLElement>;

  readonly activeMenuType = signal<MenuType>('japanese');

  readonly japaneseCategories: Category[] = [
    { id: 'soups', label: 'Soups' },
    { id: 'appetizers', label: 'Appetizers' },
    { id: 'salads_noodles', label: 'Salads & Noodles' },
    { id: 'grill_rice', label: 'Japanese Grill & Rice' },
    { id: 'sushi_rolls', label: 'Sushi & Rolls' },
    { id: 'combos_extras', label: 'Combos & Extras' },
  ];

  readonly chineseCategories: Category[] = [
    { id: 'ch_soups', label: 'Soups' },
    { id: 'ch_appetizers', label: 'Appetizers' },
    { id: 'ch_salads', label: 'Salads' },
    { id: 'ch_beef', label: 'Beef' },
    { id: 'ch_chicken', label: 'Chicken' },
    { id: 'ch_seafood', label: 'Seafood' },
    { id: 'ch_duck', label: 'Duck' },
    { id: 'ch_noodles_rice', label: 'Noodles & Fried Rice' },
    { id: 'ch_vegetables', label: 'Vegetables' },
  ];

  readonly categories = computed<Category[]>(() => {
    return this.activeMenuType() === 'japanese' ? this.japaneseCategories : this.chineseCategories;
  });

  readonly activeCategory = signal<string>('soups');
  readonly isVisible = signal(false);
  readonly defaultFallbackImage = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80';

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (img.src !== this.defaultFallbackImage) {
      img.src = this.defaultFallbackImage;
    }
  }

  private readonly japaneseMenuByCategory: Record<string, MenuSection[]> = {
    soups: [
      {
        title: 'Soups',
        items: [
          { name: 'Miso Soup', price: '90', image: 'https://images.unsplash.com/photo-1557872245-741ef0c7743b?auto=format&fit=crop&w=400&q=80' },
          { name: 'Tom Yum', price: '230', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80' },
          { name: 'Creamy Shrimp Noodles', price: '280', image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=400&q=80' },
        ],
      },
    ],
    appetizers: [
      {
        title: 'Appetizers',
        items: [
          { name: 'Fried Shrimp & Salmon (4 Pcs)', price: '160', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
          { name: 'Spring Veggie (4 Pcs)', price: '90', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Shrimp Konafa (4 Pcs)', price: '220', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80' },
          { name: 'Shrimp Dynamite (8 Pcs)', price: '200', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
        ],
      },
    ],
    salads_noodles: [
      {
        title: 'Salads',
        items: [
          { name: 'Spicy Crab Salad', price: '120', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Salmon Salad', price: '270', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
        ],
      },
      {
        title: 'Noodles',
        items: [
          { name: 'Noodles Vegetables', price: '220', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },
          { name: 'Noodles (Grilled/Fried) Chicken', price: '280', image: 'https://images.unsplash.com/photo-1627662168480-4742bec7fb5c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Noodles (Grilled/Fried) Shrimp', price: '295', image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=400&q=80' },
        ],
      },
    ],
    grill_rice: [
      {
        title: 'Japanese Grill',
        items: [
          { name: 'Salmon Teriyaki', price: '320', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=400&q=80' },
          { name: 'Chicken Teriyaki', price: '270', image: 'https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?auto=format&fit=crop&w=400&q=80' },
        ],
      },
      {
        title: 'Rice',
        items: [
          { name: 'Fried Rice Vegetables', price: '110', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
          { name: 'Fried Rice Chicken', price: '160', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
          { name: 'Fried Rice Shrimp', price: '210', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
        ],
      },
    ],
    sushi_rolls: [
      {
        title: 'Sashimi (4 Pcs)',
        items: [
          { name: 'Salmon Sashimi', price: '170', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db0a?auto=format&fit=crop&w=400&q=80' },
          { name: 'Tuna Sashimi', price: '170', image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcd33ec?auto=format&fit=crop&w=400&q=80' },
          { name: 'Octopus Sashimi', price: '215', image: 'https://images.unsplash.com/photo-1562158074-93433edca98e?auto=format&fit=crop&w=400&q=80' },
          { name: 'Seared Salmon Sashimi', price: '170', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80' },
          { name: 'Seared Tuna Sashimi', price: '170', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crab Sashimi', price: '130', image: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=400&q=80' },
          { name: 'Shrimp Sashimi', price: '160', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
          { name: 'Shrimp Tempura Sashimi', price: '160', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Mix Sashimi (10 pieces)', price: '380', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
        ],
      },
      {
        title: 'Nigiri (Per Piece)',
        items: [
          { name: 'Salmon Nigiri', price: '32', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Tuna Nigiri', price: '30', image: 'https://images.unsplash.com/photo-1562158074-93433edca98e?auto=format&fit=crop&w=400&q=80' },
          { name: 'Shrimp Nigiri', price: '35', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
          { name: 'Octopus Nigiri', price: '45', image: 'https://images.unsplash.com/photo-1562158074-93433edca98e?auto=format&fit=crop&w=400&q=80' },
          { name: 'Eel Nigiri', price: '32', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crab Sticks Nigiri', price: '22', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db0a?auto=format&fit=crop&w=400&q=80' },
          { name: 'Shrimp Tempura Nigiri', price: '35', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crab Tempura Nigiri', price: '30', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Salmon Tempura Nigiri', price: '32', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Salmon Avocado Nigiri', price: '35', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Seared Salmon Nigiri', price: '33', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Seared Tuna Nigiri', price: '35', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Smoked Salmon Nigiri', price: '32', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
        ],
      },
      {
        title: 'Hoso Maki (6 Pieces)',
        items: [
          { name: 'Salmon Maki', price: '150', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=400&q=80' },
          { name: 'Tuna Maki', price: '150', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Shrimp Maki', price: '170', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
          { name: 'Salmon Tempura Maki', price: '170', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crab Maki', price: '120', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Eel Maki', price: '130', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Caviar Maki', price: '150', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Hoso Cucumber', price: '85', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Hoso Avocado', price: '120', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Hoso Green', price: '95', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
        ],
      },
      {
        title: 'Gunkan Maki (Per Piece)',
        items: [
          { name: 'Salmon Gunkan', price: '80', image: 'https://images.unsplash.com/photo-1579871415088-028c4600f952?auto=format&fit=crop&w=400&q=80' },
          { name: 'Tuna Gunkan', price: '55', image: 'https://images.unsplash.com/photo-1579871415088-028c4600f952?auto=format&fit=crop&w=400&q=80' },
          { name: 'Shrimp Gunkan', price: '55', image: 'https://images.unsplash.com/photo-1579871415088-028c4600f952?auto=format&fit=crop&w=400&q=80' },
          { name: 'Shrimp Tempura Gunkan', price: '60', image: 'https://images.unsplash.com/photo-1579871415088-028c4600f952?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crab Gunkan', price: '50', image: 'https://images.unsplash.com/photo-1579871415088-028c4600f952?auto=format&fit=crop&w=400&q=80' },
          { name: 'Caviar Gunkan', price: '95', image: 'https://images.unsplash.com/photo-1579871415088-028c4600f952?auto=format&fit=crop&w=400&q=80' },
        ],
      },
      {
        title: 'Ura Maki (Inside-Out Rolls) 4 Pieces',
        items: [
          { name: 'Ura California', price: '105', image: 'ura california roll.JPG' },
          { name: 'Ura Salmon', price: '115', image: 'URA SALMON.JPG' },
          { name: 'Ura Tuna', price: '105', image: 'ura tuna.JPG' },
          { name: 'Ura Shrimp Tempura', price: '100', image: 'ura shrimp tempura.JPG' },
          { name: 'Ura Crab Tempura', price: '95', image: 'URA CRAB TEMPURA.JPG' },
        ],
      },
      {
        title: 'Dynamite Rolls (5 Pieces)',
        items: [
          { name: 'Dynamite Salmon', price: '160', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Dynamite Tuna', price: '160', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Dynamite Shrimp Tempura', price: '140', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Dynamite Crab', price: '110', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Dynamite Shrimp', price: '130', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
        ],
      },
      {
        title: 'Oshi (3 Pieces)',
        items: [
          { name: 'Salmon Oshi', price: '130', image: 'photo.jpg' },
          { name: 'Tuna Oshi', price: '120', image: 'photo.jpg' },
          { name: 'Shrimp Tempura Oshi', price: '150', image: 'photo.jpg' },
          { name: 'Smoked Salmon Oshi', price: '110', image: 'photo.jpg' },
          { name: 'Fried Oshi', price: '160', image: 'photo.jpg' },
          { name: 'Shrimp Oshi', price: '150', image: 'photo.jpg' },
        ],
      },
      {
        title: 'Temaki (Per Piece)',
        items: [
          { name: 'Salmon Temaki', price: '115', image: 'TEMAKI SALMON.JPG' },
          { name: 'Tuna Temaki', price: '115', image: 'TEMAKI TUNA.JPG' },
          { name: 'Shrimp Temaki', price: '115', image: 'TEMAKI SHRIMP.JPG' },
          { name: 'Shrimp Tempura Temaki', price: '115', image: 'TEMAKI SHRIMP TEMPURA.JPG' },
          { name: 'Crab Temaki', price: '100', image: 'photo.jpg' },
          { name: 'Eel Temaki', price: '100', image: 'photo.jpg' },
        ],
      },
      {
        title: 'Signature Hot Rolls / Hot Ura / Crunch Roll Selection',
        items: [
          { name: 'Salmon (4 Pieces)', price: '105', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Shrimp (4 Pieces)', price: '100', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crab (4 Pieces)', price: '80', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Tuna (4 Pieces)', price: '110', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
        ],
      },
      {
        title: 'Hot Fried Roll',
        items: [
          { name: 'Hot Clamori Roll (4 Pieces)', price: '130', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Hot Dynamite Roll (4 Pieces)', price: '120', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Volcano Roll (4 Pieces)', price: '120', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Spicy Lemon Roll (5 Pieces)', price: '140', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Sun Rise Roll (5 Pieces)', price: '140', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Hot Bermuda (5 Pieces)', price: '150', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Fried Cheddar Roll (5 Pieces)', price: '150', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Spider Roll (5 Pieces)', price: '150', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'New Hot Mano (5 Pieces)', price: '150', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Fried Gunkan (Per Piece)', price: '80', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Golden Bermuda (5 Pieces)', price: '150', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
        ],
      },
      {
        title: "Chef's Special Ura Collection (4 Pieces)",
        items: [
          { name: 'Philadelphia Roll', price: '130', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Pinky Roll', price: '130', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Clamori Roll', price: '145', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crispy Shrimp Roll', price: '125', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Philly Crispy', price: '135', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Spicy Tuna Roll', price: '130', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'New York Roll', price: '130', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'New Style Philadelphia', price: '125', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Ura Caviar', price: '140', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Red Dragon Roll', price: '135', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Dragon Roll', price: '140', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Creamy Lava Roll', price: '125', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Sun Set Roll', price: '125', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Golden Bermuda', price: '135', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Tiger Roll', price: '120', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Shrimp Paste Roll', price: '125', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Rainbow Roll', price: '130', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crispy Bermuda', price: '135', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Smoked Bermuda', price: '125', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
          { name: 'Landan Roll', price: '130', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
        ],
      },
    ],
    combos_extras: [
      {
        title: "Chef's Combo Selection",
        items: [
          { name: 'Combo 12 Pieces', price: '370', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80' },
          { name: 'Combo 20 Pieces', price: '600', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80' },
          { name: 'Combo 30 Pieces', price: '895', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80' },
          { name: 'Combo 40 Pieces', price: '1155', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80' },
          { name: 'Combo 50 Pieces', price: '1385', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80' },
        ],
      },
      {
        title: 'Extras & Add-ons',
        items: [
          { name: 'Teriyaki Sauce', price: '25', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db0a?auto=format&fit=crop&w=400&q=80' },
          { name: 'Spicy Mayo', price: '25', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db0a?auto=format&fit=crop&w=400&q=80' },
          { name: 'Ginger', price: '20', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db0a?auto=format&fit=crop&w=400&q=80' },
          { name: 'Wasabi', price: '15', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db0a?auto=format&fit=crop&w=400&q=80' },
          { name: 'Cheese', price: '25', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db0a?auto=format&fit=crop&w=400&q=80' },
          { name: 'Sriracha', price: '20', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db0a?auto=format&fit=crop&w=400&q=80' },
          { name: 'Extra Shrimp', price: '55', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db0a?auto=format&fit=crop&w=400&q=80' },
          { name: 'Extra Chicken', price: '50', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db0a?auto=format&fit=crop&w=400&q=80' },
          { name: 'Chopsticks', price: '10', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db0a?auto=format&fit=crop&w=400&q=80' },
        ],
      },
    ],
  };

  private readonly chineseMenuByCategory: Record<string, MenuSection[]> = {
    ch_soups: [
      {
        title: 'Soups (شوربات)',
        items: [
          { name: 'Shantung Soup', price: '60', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80' },
          { name: 'Mixed Vegetables Soup', price: '70', image: 'https://images.unsplash.com/photo-1547928521-1876fa972162?auto=format&fit=crop&w=400&q=80' },
          { name: 'Broccoli Soup', price: '70', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80' },
          { name: 'Hot & Sour Soup', price: '90', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80' },
          { name: 'Chicken Glass Noodles Soup', price: '70', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80' },
          { name: 'Seafood Soup', price: '70', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80' },
          { name: 'Tam Yam Shrimp Soup', price: '70', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80' },
        ],
      },
    ],
    ch_appetizers: [
      {
        title: 'Appetizers (مقبلات)',
        items: [
          { name: 'Spring Rolls Vegetables', price: '40', image: 'https://images.unsplash.com/photo-1544333346-64e4fe18274d?auto=format&fit=crop&w=400&q=80' },
          { name: 'Spring Rolls Chicken', price: '70', image: 'https://images.unsplash.com/photo-1544333346-64e4fe18274d?auto=format&fit=crop&w=400&q=80' },
          { name: 'Spring Rolls Beef', price: '70', image: 'https://images.unsplash.com/photo-1544333346-64e4fe18274d?auto=format&fit=crop&w=400&q=80' },
          { name: 'Spring Rolls Shrimp', price: '170', image: 'https://images.unsplash.com/photo-1544333346-64e4fe18274d?auto=format&fit=crop&w=400&q=80' },
          { name: 'Wanton Chicken & Shrimp (10 Pcs) Steamed', price: '60', image: 'https://images.unsplash.com/photo-1563245391-da13a699c43a?auto=format&fit=crop&w=400&q=80' },
          { name: 'Wanton Chicken & Shrimp (10 Pcs) Fried', price: '50', image: 'https://images.unsplash.com/photo-1563245391-da13a699c43a?auto=format&fit=crop&w=400&q=80' },
          { name: 'Beef Dumpling (5 Pcs) Steamed', price: '60', image: 'https://images.unsplash.com/photo-1563245391-da13a699c43a?auto=format&fit=crop&w=400&q=80' },
          { name: 'Beef Dumpling (5 Pcs) Fried', price: '80', image: 'https://images.unsplash.com/photo-1563245391-da13a699c43a?auto=format&fit=crop&w=400&q=80' },
          { name: 'Shrimp Crackers', price: '45', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crispy Fried Mushroom', price: '125', image: 'https://images.unsplash.com/photo-1627608224097-cc68453448f2?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crispy Fried Calamari', price: '290', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=80' },
        ],
      },
    ],
    ch_salads: [
      {
        title: 'Salads (سلطات)',
        items: [
          { name: 'Chinese Salad', price: '260', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80' },
          { name: 'Cabbage Chili Salad', price: '260', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80' },
          { name: 'Shantung Salad', price: '260', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
          { name: 'Sweet Corn Chicken Salad', price: '260', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
          { name: 'Sliced Cucumber Salad', price: '265', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=80' },
          { name: 'Seafood Salad', price: '265', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
        ],
      },
    ],
    ch_beef: [
      {
        title: 'Beef (أطباق اللحم البقري)',
        items: [
          { name: 'Szechuan Beef', price: '270', image: 'https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=400&q=80' },
          { name: 'Hot Chili Beef', price: '260', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
          { name: 'Black Pepper Beef', price: '260', image: 'https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=400&q=80' },
          { name: 'Green Pepper Beef', price: '260', image: 'https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=400&q=80' },
          { name: 'Kung Pao Beef', price: '235', image: 'https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=400&q=80' },
          { name: 'Beef with Mushroom & Bamboo', price: '200', image: 'https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=400&q=80' },
          { name: 'Beef with Shiitake Mushroom & Oyster Sauce', price: '200', image: 'https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=400&q=80' },
          { name: 'Beef with Onion & Soya', price: '200', image: 'https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=400&q=80' },
          { name: 'Beef with Ginger & Garlic', price: '200', image: 'https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=400&q=80' },
          { name: 'Beef with Teriyaki Sauce & Mushroom', price: '240', image: 'https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=400&q=80' },
          { name: 'BBQ Beef', price: '260', image: 'https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=400&q=80' },
          { name: 'Beef with Potatoes', price: '230', image: 'https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=400&q=80' },
        ],
      },
    ],
    ch_chicken: [
      {
        title: 'Chicken (أطباق الفراخ)',
        items: [
          { name: 'Crispy Fried Chicken Sweet & Sour', price: '215', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crispy Fried Chicken Teriyaki', price: '240', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crispy Fried Chicken Curry', price: '240', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crispy Fried Chicken Lemon', price: '260', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },
          { name: 'Kong Pao Chicken', price: '215', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },
          { name: 'Szechuan Chicken', price: '215', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },
          { name: 'Hot Chili Chicken', price: '260', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },
          { name: 'Green Pepper Chicken', price: '240', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },
          { name: 'Chicken with Mushroom & Bamboo', price: '240', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },
          { name: 'Chicken with Broccoli & Mushroom', price: '240', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },
          { name: 'Chicken with Cashew', price: '240', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },
          { name: 'Chicken with Ginger & Garlic', price: '280', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },
          { name: 'BBQ Chicken', price: '240', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },
          { name: 'Chicken with Shiitake Mushroom', price: '240', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },
        ],
      },
    ],
    ch_seafood: [
      {
        title: 'Seafood (المأكولات البحرية)',
        items: [
          { name: 'Crispy Fish Sweet & Sour', price: '245', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crispy Fish Lemon', price: '300', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crispy Fish Teriyaki', price: '300', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crispy Fish Curry', price: '300', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=80' },
          { name: 'Szechuan Fish', price: '300', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=80' },
          { name: 'Hot Chili Fish', price: '310', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=80' },
          { name: 'Fish with Ginger & Soya', price: '360', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=80' },
          { name: 'Fish with Oyster Sauce', price: '340', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crispy Shrimp Sweet & Sour', price: '350', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crispy Shrimp Lemon', price: '350', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crispy Shrimp Teriyaki', price: '335', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
          { name: 'Crispy Shrimp Curry', price: '320', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
          { name: 'Kung Pao Shrimp', price: '270', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
          { name: 'Szechuan Shrimp', price: '290', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
          { name: 'Hot Chili Shrimp', price: '270', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
          { name: 'Cashew Shrimp', price: '270', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
          { name: 'Shrimp with Shiitake Mushroom & Oyster Sauce', price: '270', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
          { name: 'Shrimp with Ginger & Garlic', price: '80', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
          { name: 'BBQ Shrimp', price: '110', image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?auto=format&fit=crop&w=400&q=80' },
        ],
      },
    ],
    ch_duck: [
      {
        title: 'Duck (أطباق البط)',
        items: [
          { name: 'Sliced Duck with Ginger & Garlic', price: '125', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
          { name: 'Sliced Duck with Mushroom & Bamboo', price: '160', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
          { name: 'Sliced Duck with Teriyaki Sauce', price: '140', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
          { name: 'Sliced Duck with Black Pepper', price: '160', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
          { name: 'Sliced Duck with Hot Chili', price: '185', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
        ],
      },
    ],
    ch_noodles_rice: [
      {
        title: 'Noodles (المكرونة)',
        items: [
          { name: 'Grilled Noodles Vegetables', price: '210', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },
          { name: 'Grilled Noodles Chicken', price: '260', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },
          { name: 'Grilled Noodles Beef', price: '45', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },
          { name: 'Grilled Noodles Shrimp', price: '55', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },
          { name: 'Clamori Grilled Noodles', price: '65', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },
          { name: 'Glass Noodles Vegetables', price: '80', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },
          { name: 'Glass Noodles Chicken', price: '100', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },
          { name: 'Glass Noodles Beef', price: '100', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },
          { name: 'Glass Noodles Shrimp', price: '40', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },
        ],
      },
      {
        title: 'Fried Rice (الأرز)',
        items: [
          { name: 'Fried Rice Vegetables', price: '120', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
          { name: 'Fried Rice Chicken', price: '100', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
          { name: 'Fried Rice Beef', price: '130', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
          { name: 'Fried Rice Shrimp', price: '60', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
          { name: 'Fried Rice Clamori', price: '60', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
          { name: 'Clamori Fried Rice', price: '60', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
          { name: 'Steamed Rice', price: '60', image: 'https://images.unsplash.com/photo-1512058560366-cd242d4586ee?auto=format&fit=crop&w=400&q=80' },
        ],
      },
    ],
    ch_vegetables: [
      {
        title: 'Vegetables (أطباق الخضار)',
        items: [
          { name: 'Mixed Veg With Garlic & Mushrooms', price: '60', image: 'https://images.unsplash.com/photo-1547928521-1876fa972162?auto=format&fit=crop&w=400&q=80' },
          { name: 'Mixed Veg With Shiitake Mushrooms Bamboo', price: '60', image: 'https://images.unsplash.com/photo-1547928521-1876fa972162?auto=format&fit=crop&w=400&q=80' },
          { name: 'Broccoli Mushrooms Bamboo', price: '60', image: 'https://images.unsplash.com/photo-1547928521-1876fa972162?auto=format&fit=crop&w=400&q=80' },
        ],
      },
    ],
  };

  readonly activeSections = computed<MenuSection[]>(() => {
    const currentMenu = this.activeMenuType() === 'japanese' ? this.japaneseMenuByCategory : this.chineseMenuByCategory;
    const items = currentMenu[this.activeCategory()] ?? [];
    
    // Add animations key trigger by returning a new array reference
    return [...items];
  });

  readonly columns = computed<MenuSection[][]>(() => {
    const groups = this.activeSections();
    if (!groups.length) return [[], []];
    const mid = Math.ceil(groups.length / 2);
    return [groups.slice(0, mid), groups.slice(mid)];
  });

  selectMenuType(type: MenuType): void {
    if (this.activeMenuType() === type) return;
    
    // Switch the menu type
    this.activeMenuType.set(type);
    
    // Reset to the first category of the newly selected menu
    if (type === 'japanese') {
      this.activeCategory.set(this.japaneseCategories[0].id);
    } else {
      this.activeCategory.set(this.chineseCategories[0].id);
    }
  }

  selectCategory(id: string): void {
    if (id === this.activeCategory()) return;
    this.activeCategory.set(id);
  }

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      this.isVisible.set(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.isVisible.set(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '100px',
        threshold: 0.1,
      }
    );

    observer.observe(this.incredibleSection.nativeElement);
  }
}
