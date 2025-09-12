import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

export interface Seller {
  id: string;
  email: string;
  name: string;
  description?: string;
  logoUrl?: string;
}

@Component({
  selector: 'app-seller-list-page',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, RouterModule],
  templateUrl: './seller-list.page.html',
  styleUrls: ['./seller-list.page.scss']
})
export class SellerListPage implements OnInit {
  private http = inject(HttpClient);

  sellers: Seller[] = [];
  userId: string = 'c3f2e8f8-7a7f-4144-855d-88dc46849b9b'; // later take from auth/session

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadSellers();
  }

  loadSellers() {
    this.http.get<Seller[]>(`http://localhost:8081/api/sellers/user/${this.userId}`)
      .subscribe({
        next: (data) => this.sellers = data,
        error: (err) => console.error('Failed to load sellers', err)
      });
  }

  goToSeller(seller: Seller) {
    console.log('Go to seller detail:', seller.id);
    this.router.navigate(['/sellers', seller.id, 'dashboard']);
    // TODO: Router navigation e.g. this.router.navigate(['/sellers', seller.id])
  }
}
