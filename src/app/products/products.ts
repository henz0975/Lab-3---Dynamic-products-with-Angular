import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent {

  cartCount = 0;
  cartTotal = 0;

  products = [
    {
      name: 'Laptop',
      price: 50000,
      category: 'Electronics',
      image: 'assets/products/laptop.jpg'
    },
    {
      name: 'Phone',
      price: 20000,
      category: 'Electronics',
      image: 'assets/products/phone.jpg'
    },
    {
      name: 'Headphones',
      price: 3000,
      category: 'Accessories',
      image: 'assets/products/headphones.jpg'
    },
    {
      name: 'Keyboard',
      price: 1500,
      category: 'Accessories',
      image: 'assets/products/keyboard.jpg'
    },
    {
      name: 'Mouse',
      price: 800,
      category: 'Accessories',
      image: 'assets/products/mouse.jpg'
    }
  ];

  addToCart(product: any) {
    this.cartCount++;
    this.cartTotal += product.price;
  }
}