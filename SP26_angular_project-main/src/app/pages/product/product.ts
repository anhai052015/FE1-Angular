import { Component, signal, OnInit } from '@angular/core';
import { IProduct, ProductService } from '../../services/product';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {
  constructor(private productService: ProductService) {}
  // products: IProduct[] = [];
  products = signal<IProduct[]>([]);

  loadProducts() {
    this.productService.fetchProducts().subscribe((data: IProduct[]) => {
      this.products.set(data);
    });
  }

  ngOnInit() {
    this.loadProducts();
  }

  deleteProduct(product: IProduct) {
    this.productService.deleteProduct(product.id).subscribe(() => {
      this.products.set(this.products().filter((p) => p.id !== product.id));
    });
  }
}
