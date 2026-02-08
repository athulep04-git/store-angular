import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  // baseUrl: string = 'http://localhost:3000/products';
  baseUrl: string = 'https://store-server1.onrender.com/products';
  constructor(private http: HttpClient) {}


  addProduct(product: any) {
    return this.http.post(this.baseUrl, product);
  }
  getProducts() {
    return this.http.get(this.baseUrl);
  }
  getProductById(id: string) {
    return this.http.get(`${this.baseUrl}/${id}`);
  }
  updateProduct(id: string, product: any) {
    return this.http.put(`${this.baseUrl}/${id}`, product);
  }
  deleteProduct(id: string) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
