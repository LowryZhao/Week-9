import { Routes } from '@angular/router';
import { ProductsListComponent } from './pages/products-list/products-list';
import { AddProductComponent } from './pages/add-product/add-product';
import { UpdateProductComponent } from './pages/update-product/update-product';

export const routes: Routes = [
  { path: '', component: ProductsListComponent },
  { path: 'add', component: AddProductComponent },
  { path: 'update/:id', component: UpdateProductComponent },
];
