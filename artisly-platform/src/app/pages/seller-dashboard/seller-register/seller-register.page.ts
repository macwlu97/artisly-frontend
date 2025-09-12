import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { SellerService } from '../../../services/seller.service';

@Component({
  selector: 'app-seller-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './seller-register.page.html',
  styleUrls: ['./seller-register.page.scss']
})
export class SellerRegisterPage {
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    name: ['', Validators.required]
  });

  success = false;

  constructor(private fb: FormBuilder, private sellerService: SellerService) {}

  submit() {
    if (this.form.invalid) return;
    this.sellerService.register(this.form.value as any).subscribe({
      next: () => (this.success = true)
    });
  }
}
