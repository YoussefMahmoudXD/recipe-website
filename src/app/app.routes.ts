import { Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { ProductsComponent } from './products/products.component';
import { ProductComponent } from './product/product.component';
import { NotsfoundComponent } from './notsfound/notsfound.component';

export const routes: Routes = [
  {path: '' , component: ProductsComponent},
  {path: 'about' , component: AboutComponent},
  {path: 'home' , component: ProductsComponent},
  {path: 'product/:id' , component: ProductComponent},
  {path: '**' , component: NotsfoundComponent}
];
