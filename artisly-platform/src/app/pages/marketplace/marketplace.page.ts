// src/app/pages/marketplace/marketplace.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { ProductCardComponent, ProductVM } from '../../shared/product-card/product-card.component';
import { ProductService } from '../../services/product.service'; // użyj swojego
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-marketplace',
  standalone: true,
  imports: [CommonModule, FormsModule, MatInputModule, ProductCardComponent, MatButtonModule],
  templateUrl: './marketplace.page.html',
  styleUrls: ['./marketplace.page.scss']
})
export class MarketplacePage implements OnInit {
  products: ProductVM[] = [];
  q = '';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    // zmień na realne API
    this.productService.search('').subscribe(p => this.products = p);
  }

  onSearch() {
    this.productService.search(this.q).subscribe(p => this.products = p);
  }
}
