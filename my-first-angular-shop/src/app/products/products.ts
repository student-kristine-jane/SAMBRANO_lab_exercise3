import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  products = [
    { name: 'Arezzo', price: 8000, available: true, image: 'assets/images/arezzo.jpg' },
    { name: 'Saint Laurent', price: 70000, available: false, image: 'assets/images/saint laurent.jpg' },
    { name: 'ZARA', price: 9000, available: true, image: 'assets/images/zara.jpg' }
  ];

  addToCart(product: any) {
    alert(product.name + ' added to cart!');
  }
}