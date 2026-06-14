import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';
import {API} from '../config/api'
import { ProductPage } from '../models/product-page';
import { MovementPage } from '../models/movement-page';
import { Movement } from '../models/Movement';
@Injectable({
  providedIn: 'root'
})

export class MovementService {
    private http = inject(HttpClient);
    private readonly baseUrl = API.movements;


    getHistoryById(id: number,page:number,size:number): Observable<MovementPage> {
        const params = {
            page: page.toString(),
            size: size.toString()
        };
    return this.http.get<MovementPage>(
      `${this.baseUrl}/${id}/history`,{params}
    );
    }
    saveMovement(movement:Movement):Observable<Movement>{
      return this.http.post<Movement>(this.baseUrl,movement);
    }
}