import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Avis {
  id: number;
  auteur: string;
  note: number;
  commentaire: string;
}

@Injectable({
  providedIn: 'root',
})
export class AvisService {
  // Adapte à ton backend
  private readonly apiUrl = 'http://localhost:3000/avis';

  constructor(private http: HttpClient) { }

  getAvis(): Observable<Avis[]> {
    return this.http.get<Avis[]>(this.apiUrl);
  }
}
