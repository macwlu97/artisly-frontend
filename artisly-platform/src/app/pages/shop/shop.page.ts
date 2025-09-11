// src/app/pages/shop/shop.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent, ProductVM } from '../../shared/product-card/product-card.component';
import { ShopService } from '../../services/shop.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule, ProductCardComponent, MatCardModule, MatButtonModule],
  templateUrl: './shop.page.html',
  styleUrls: ['./shop.page.scss']
})
export class ShopPage implements OnInit {
  sellerSlug!: string;
  storeName = '';
  products: ProductVM[] = [];

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private shopService: ShopService
  ) {}

  ngOnInit(): void {
    // try route param first
    this.sellerSlug = this.route.snapshot.paramMap.get('slug') || '';

    // If no slug in route, try to derive from hostname (subdomain)
    if (!this.sellerSlug) {
      const hostname = window.location.hostname; // e.g. ania.twojsklep.pl
      const parts = hostname.split('.');
      if (parts.length > 2) {
        this.sellerSlug = parts[0];
      }
    }

    if (this.sellerSlug) {
      this.loadStore();
      this.loadProducts();
    } else {
      // fallback — show marketplace or message
      this.storeName = 'Shop not found';
    }
  }

  loadStore() {
    this.shopService.getBySlug(this.sellerSlug).subscribe(s => {
      this.storeName = s.name;
    });
  }

  loadProducts() {
    this.productService.bySellerSlug(this.sellerSlug).subscribe(p => this.products = p);
  }
}
