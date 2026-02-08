import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  baseUrl:string='http://localhost:3000/products';

  constructor(private http: HttpClient) {}

  addProduct(product:any) {
    return this.http.post(this.baseUrl,product);
  }
  getProducts() {
  return this.http.get<any[]>(this.baseUrl);
  }
  getProductById(id: number) {
  return this.http.get(`${this.baseUrl}/${id}`);
  }
  updateProduct(id: number, product: any) {
    return this.http.put(`${this.baseUrl}/${id}`, product);
  }
  deleteProduct(id: number) {
  return this.http.delete(`${this.baseUrl}/${id}`);
}
}


