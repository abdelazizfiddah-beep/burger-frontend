import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BurgerService } from '../../burgers/burger';

@Component({
  selector: 'app-burgers',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './burgers.html',
  styleUrl: './burgers.scss',
})
export class Burgers {
  private burgerService = inject(BurgerService);

  burgers = signal<any[]>([]);
  isLoading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.burgerService.getBurgers().subscribe({
      next: (response: any) => {
        this.burgers.set(response.data);
        this.isLoading.set(false);
      },
      error: () => {
        this.error.set('Impossible de charger les burgers.');
        this.isLoading.set(false);
      },
    });
  }
}
