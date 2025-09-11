// src/app/pages/seller-dashboard/seller-dashboard.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Router } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-seller-dashboard',
  standalone: true,
  imports: [CommonModule, MatListModule, MatButtonModule],
  templateUrl: './seller-dashboard.page.html',
  styleUrls: ['./seller-dashboard.page.scss']
})
export class SellerDashboardPage implements OnInit {
  // for demo we assume sellerId is known (auth required in real app)
  sellerId = 'demo-seller';
  products: any[] = [];

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.productService.bySeller(this.sellerId).subscribe(p => this.products = p);
  }

  goCreate() {
    this.router.navigate(['/dashboard/create']); // stub
  }

  edit(id: string) {
    this.router.navigate(['/products', id]); // reuse product page if needed
  }
}
