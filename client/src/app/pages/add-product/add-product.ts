import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../services/product';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Add Product</h2>
    <form (ngSubmit)="submit()">
      <label>Business ID:
        <input type="number" [(ngModel)]="model.id" name="id" required>
      </label><br>
      <label>Name:
        <input [(ngModel)]="model.name" name="name" maxlength="50" required>
      </label><br>
      <label>Description:
        <input [(ngModel)]="model.description" name="description" maxlength="255">
      </label><br>
      <label>Price:
        <input type="number" step="0.01" [(ngModel)]="model.price" name="price" required>
      </label><br>
      <label>Units:
        <input type="number" [(ngModel)]="model.units" name="units" required>
      </label><br>
      <button type="submit">Create</button>
    </form>
  `
})
export class AddProductComponent {
  model: Product = { id: 0, name: '', description: '', price: 0, units: 0 };

  constructor(private api: ProductService) {}

  submit() {
    this.api.add(this.model).subscribe(() => location.href = '/');
  }
}
