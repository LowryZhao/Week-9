import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-update-product',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Update Product</h2>
    <form (ngSubmit)="submit()">
      <label>Name: <input [(ngModel)]="name" name="name"></label><br>
      <label>Description: <input [(ngModel)]="description" name="description"></label><br>
      <label>Price: <input type="number" step="0.01" [(ngModel)]="price" name="price"></label><br>
      <label>Units: <input type="number" [(ngModel)]="units" name="units"></label><br>
      <button type="submit">Update</button>
    </form>
  `
})
export class UpdateProductComponent implements OnInit {
  id!: number; 
  name = '';
  description = '';
  price: any = '';
  units: any = '';

  constructor(private route: ActivatedRoute, private api: ProductService) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
  }

  submit() {
    if (!this.id) return;
    const patch: any = {};
    if (this.name) patch.name = this.name;
    if (this.description) patch.description = this.description;
    if (this.price !== '') patch.price = Number(this.price);
    if (this.units !== '') patch.units = Number(this.units);

    this.api.update(this.id, patch).subscribe(() => location.href = '/');
  }
}
