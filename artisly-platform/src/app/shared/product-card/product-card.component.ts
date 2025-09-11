import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';

export interface ProductVM {
  id: string;
  name: string;
  description?: string;
  price: number;
  category?: string;
  sellerId?: string;
  sellerSlug?: string;
}

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input() product!: ProductVM;

  constructor(private router: Router) {}

  openProduct() {
    // navigate to shop page for the product's seller and product id anchor
    if (this.product?.sellerSlug) {
      this.router.navigate(['/shop', this.product.sellerSlug], { fragment: this.product.id });
    }
  }
}
