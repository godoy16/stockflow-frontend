import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';
import {API} from '../config/api'
import { ProductPage } from '../models/product-page';
@Injectable({
  providedIn: 'root'
})
export class ProductService {
    private http = inject(HttpClient);
    private readonly baseUrl = API.products;


    getById(id: number): Observable<Product> {
    return this.http.get<Product>(
      `${this.baseUrl}/${id}`
    );
    }
    getByCategory(category: string,page: number,size: number
        ): Observable<ProductPage> {
        const params = {
            category,
            page: page.toString(),
            size: size.toString()
        };

        return this.http.get<ProductPage>(this.baseUrl, { params });
    }
}