import { environment } from '../../../../environments/environment';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private http: HttpClient) {}

  getAllProducts(): Observable<any> {
    return this.http.get(`${environment.baseUrl}products`);
  }
  getProductDetails(id:string|null): Observable<any> {
    return this.http.get(`${environment.baseUrl}products/${id}`);
  }
}
