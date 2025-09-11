// src/app/services/shop.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ShopVM {
  slug: string;
  name: string;
  description?: string;
  sellerId?: string;
}

@Injectable({ providedIn: 'root' })
export class ShopService {
  private api = (window as any).__env?.API_URL || 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  getBySlug(slug: string): Observable<ShopVM> {
    return this.http.get<ShopVM>(`${this.api}/shops/${slug}`);
  }
}
