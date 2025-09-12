import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SellerDto {
  id: string;
  email: string;
  name: string;
  description?: string;
  logoUrl?: string;
}

export interface RegisterSellerRequest {
  email: string;
  name: string;
}

@Injectable({ providedIn: 'root' })
export class SellerService {
  private baseUrl = 'http://localhost:8081/api/sellers'; // adapt to your backend

//   private baseUrl = '/api/sellers';

  constructor(private http: HttpClient) {}

  register(req: RegisterSellerRequest): Observable<SellerDto> {
    return this.http.post<SellerDto>(this.baseUrl, req);
  }
}
