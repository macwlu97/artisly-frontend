import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ProductService } from '../../../services/product.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './product-form.page.html',
  styleUrl: './product-form.page.scss'
})
export class ProductFormPage {
  sellerId = '';
  name = '';
  description = '';
  price!: number;
  category = '';

  constructor(private service: ProductService, private router: Router) {}

  create() {
    this.service.create({
      sellerId: this.sellerId,
      name: this.name,
      description: this.description,
      price: this.price,
      category: this.category
    }).subscribe(res => {
      console.log('Created', res);
      this.router.navigate(['/products']);
    });
  }
}
