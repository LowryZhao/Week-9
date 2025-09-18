import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  units: number;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private http: HttpClient) {}

  list(): Observable<Product[]> {
    return this.http.get<Product[]>('/api/products');
  }

  add(product: Product): Observable<any> {
    return this.http.post('/api/products', product);
  }

  update(id: number, patch: Partial<Product>): Observable<any> {
    return this.http.put(`/api/products/${id}`, patch);
  }

  remove(id: number): Observable<any> {
    return this.http.delete(`/api/products/${id}`);
  }
}
