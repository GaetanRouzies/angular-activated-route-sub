import { Routes } from '@angular/router';
import { ProductDetails } from './product-details/product-details';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', component: Home },
  { path: 'product-details/:id', component: ProductDetails },
];
