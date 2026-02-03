import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AvisService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8000/avis'; // adapte l'URL

  getAvis(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
}
