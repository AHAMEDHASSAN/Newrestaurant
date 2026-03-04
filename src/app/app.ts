import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BackToTop } from './Components/BackToTop/back-to-top';
import { Footer } from './Components/Footer/footer';
import { Header } from './Components/Header/header';
import { FavoriteMenuComponent } from './Pages/Home/FavoriteMenu/favorite-menu';
import { HappyCustomersComponent } from './Pages/Home/HappyCustomers/happy-customers';
import { Hero } from './Pages/Home/Hero/hero';
import { IncredibleFoodComponent } from './Pages/Home/IncredibleFood/incredible-food';
import { PhilosophyComponent } from './Pages/Home/Philosophy/philosophy';

import { Reservation } from './Pages/Home/Reservation/reservation';
import { SashimiGalleryComponent } from './Pages/Home/SashimiGallery/sashimi-gallery';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Hero, FavoriteMenuComponent, PhilosophyComponent, IncredibleFoodComponent, HappyCustomersComponent, SashimiGalleryComponent, Reservation, BackToTop],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
