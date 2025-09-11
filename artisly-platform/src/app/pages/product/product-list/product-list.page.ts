import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { ProductService } from '../../../services/product.service';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule
  ],
  templateUrl: './product-list.page.html',
  styleUrl: './product-list.page.scss'
})
export class ProductListPage implements OnInit {
  products: Product[] = [];
  searchQuery = '';

  constructor(private service: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll() {
    this.service.search('').subscribe(p => this.products = p);
  }

  onSearch() {
    if (this.searchQuery.length > 1) {
      this.service.search(this.searchQuery).subscribe(p => this.products = p);
    } else {
      this.loadAll();
    }
  }

  goToDetails(id: string) {
    this.router.navigate(['/products', id]);
  }
}
