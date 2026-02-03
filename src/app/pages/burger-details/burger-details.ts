import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BurgerService } from '../../burgers/burger';

@Component({
  selector: 'app-burger-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './burger-details.html',
  styleUrl: './burger-details.scss',
})
export class BurgerDetails {
  private route = inject(ActivatedRoute);
  private burgerService = inject(BurgerService);

  burger = signal<any | null>(null);
  isLoading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : NaN;

    if (isNaN(id)) {
      this.error.set('Identifiant invalide.');
      this.isLoading.set(false);
      return;
    }

    this.burgerService.getBurger(id).subscribe({
      next: (response: any) => {
        this.burger.set(response.data);
        this.isLoading.set(false);
      },
      error: () => {
        this.error.set('Burger introuvable.');
        this.isLoading.set(false);
      },
    });
  }
}
