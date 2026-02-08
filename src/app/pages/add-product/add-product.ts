import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/apiservice';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-product.html',
  styleUrls: ['./add-product.css']
})
export class AddProduct {

  product = {
    name: '',
    category: '',
    price: '',
    image: '',
    description: ''
  };

  constructor(private api: ApiService) {}

  addProduct() {
    if (
      this.product.name &&
      this.product.category &&
      this.product.price &&
      this.product.image &&
      this.product.description
    ) {
      this.api.addProduct(this.product).subscribe(() => {
        alert('Product added successfully');

        // reset form
        this.product = {
          name: '',
          category: '',
          price: '',
          image: '',
          description: ''
        };
      });
    } else {
      alert('Please fill all fields');
    }
  }
}
