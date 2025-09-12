import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-seller-dashboard',
  standalone: true,
  imports: [RouterModule, CommonModule, MatListModule, MatButtonModule],
  templateUrl: './seller-dashboard.page.html',
  styleUrls: ['./seller-dashboard.page.scss']
})
export class SellerDashboardPage implements OnInit {
  sellerId!: string;
  products: any[] = [];

  constructor(
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.sellerId = this.route.snapshot.paramMap.get('sellerId')!;
    this.load();
  }

  load() {
    this.productService.bySeller(this.sellerId)
      .subscribe(p => (this.products = p));
  }

  goCreate() {
    this.router.navigate(['/sellers', this.sellerId, 'dashboard', 'products', 'new']);
  }

  edit(id: string) {
    this.router.navigate(['/sellers', this.sellerId, 'dashboard', 'products', id, 'edit']);
  }
}
