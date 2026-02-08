import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/apiservice';

@Component({
  selector: 'app-edit-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-product.html',
  styleUrls: ['./edit-product.css']
})
export class EditProduct {

  product: any = {
    name: '',
    category: '',
    price: '',
    image: '',
    description: ''
  };

  productId!: string;

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      alert('Invalid product');
      this.router.navigate(['/all-products']);
      return;
    }

    this.productId = id;

    this.api.getProductById(this.productId).subscribe({
      next: (res: any) => {
        this.product = res;
      },
      error: () => {
        alert('Product not found');
        this.router.navigate(['/all-products']);
      }
    });
  }

  updateProduct() {
    this.api.updateProduct(this.productId, this.product).subscribe({
      next: () => {
        alert('Product updated successfully');
        this.router.navigate(['/all-products']);
      },
      error: (err: any) => {
        console.log('Error updating product', err);
      }
    });
  }
}
