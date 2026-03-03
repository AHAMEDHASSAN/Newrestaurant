import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BackToTop } from './Components/BackToTop/back-to-top';
import { Footer } from './Components/Footer/footer';
import { Header } from './Components/Header/header';
import { FavoriteMenuComponent } from './Pages/Home/FavoriteMenu/favorite-menu';
import { IncredibleFoodComponent } from './Pages/Home/IncredibleFood/incredible-food';
import { Hero } from './Pages/Home/Hero/hero';
import { PhilosophyComponent } from './Pages/Home/Philosophy/philosophy';
import { HappyCustomersComponent } from './Pages/Home/HappyCustomers/happy-customers';
import { LatestBlogComponent } from './Pages/Home/LatestBlog/latest-blog';
import { SashimiGalleryComponent } from './Pages/Home/SashimiGallery/sashimi-gallery';
import { Reservation } from './Pages/Home/Reservation/reservation';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Hero, FavoriteMenuComponent, PhilosophyComponent, IncredibleFoodComponent, HappyCustomersComponent, LatestBlogComponent, SashimiGalleryComponent, Reservation, BackToTop],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
