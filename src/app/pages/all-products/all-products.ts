import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/apiservice';

@Component({
  selector: 'app-all-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './all-products.html',
  styleUrls: ['./all-products.css'],
})
export class AllProducts {

  products: any[] = [];
  

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.getProducts();
  }

  getProducts() {
    this.api.getProducts().subscribe({
      next: (res: any) => {
        this.products = res;
      },
      error: (err: any) => {
        console.log('Error in fetching products ' + err);
      }
    });
  }

  deleteProduct(id: number) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.api.deleteProduct(id).subscribe({
        next: () => {
          alert('Product deleted');
          this.getProducts();
        },
        error: (err: any) => {
          console.log('Error in deleting product ' + err);
        }
      });
    }
  }
}
