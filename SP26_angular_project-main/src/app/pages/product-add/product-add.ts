import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, IProduct } from '../../services/product';

@Component({
  selector: 'app-product-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-add.html',
  styleUrl: './product-add.css',
})
export class ProductAdd {
  product: Omit<IProduct, 'id'> = {
    name: '',
    price: 0,
    description: '',
    quantity: 0,
  };

  constructor(private productService: ProductService, private router: Router) {}

  submit() {
    if (!this.product.name.trim()) return;

    this.productService.addProduct(this.product).subscribe({
      next: () => this.router.navigate(['/products']),
      error: (err) => console.error(err),
    });
  }
}
