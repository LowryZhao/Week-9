import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService, Product } from '../../services/product';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h2>Products</h2>
    <p><a routerLink="/add">Add Product</a></p>

    <ul>
      <li *ngFor="let p of products">
        <b>{{ p.name }}</b>
        - {{ p.price | currency:'AUD':'symbol' }}
        - Units: {{ p.units }}
        <button (click)="gotoEdit(p)">Edit</button>
        <button (click)="del(p)">Delete</button>
      </li>
    </ul>
  `
})
export class ProductsListComponent implements OnInit {
  products: Product[] = [];

  constructor(private api: ProductService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.api.list().subscribe((d: Product[]) => this.products = d);
  }

  gotoEdit(p: Product) {
    if (typeof p.id !== 'number') return;
    location.href = '/update/' + p.id;
  }

  del(p: Product) {
    if (typeof p.id !== 'number') return;
    this.api.remove(p.id).subscribe(() => this.load());
  }
}
