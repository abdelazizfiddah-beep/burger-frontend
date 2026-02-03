import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AvisService, Avis } from '../../../avis/avis';

@Component({
  selector: 'app-avis',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './avis.html',
  styleUrl: './avis.scss',
})
export class AvisComponent implements OnInit {
  private avisService = inject(AvisService);

  avis = signal<Avis[]>([]);
  isLoading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.avisService.getAvis().subscribe({
      next: (response: Avis[]) => {
        this.avis.set(response);
        this.isLoading.set(false);
      },
      error: (err: unknown) => {
        console.error('Erreur lors du chargement des avis :', err);
        this.error.set('Impossible de charger les avis.');
        this.isLoading.set(false);
      },
    });
  }
}
