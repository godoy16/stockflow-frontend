import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {API} from '../config/api'
import { MovementPage } from '../models/movement-page';
import { AlertPage } from '../models/alert-page';
@Injectable({
  providedIn: 'root'
})

export class AlertService {
    private http = inject(HttpClient);
    private readonly baseUrl = API.alerts;


    getAllAlerts(page:number,size:number): Observable<AlertPage> {
        const params = {
            page: page.toString(),
            size: size.toString()
        };
    return this.http.get<AlertPage>(
      `${this.baseUrl}`,{params}
    );
    }
    
}