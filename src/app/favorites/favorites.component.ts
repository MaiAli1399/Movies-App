import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { FavoritesService } from '../favorites.service';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.css']
})
export class FavoritesComponent implements OnInit {
  private favoritesService = inject(FavoritesService);
  private router = inject(Router);
  favoriteMovies: any[] = [];

  ngOnInit(): void {
    // Subscribe to changes in favorites
    this.favoritesService.favorites$.subscribe(favorites => {
      this.favoriteMovies = favorites;
    });
  }

  toggleFavorite(event: Event, movie: any): void {
    event.stopPropagation();
    this.favoritesService.toggleFavorite(movie);
  }

  isFavorite(movie: any): boolean {
    return this.favoritesService.isFavorite(movie.id);
  }

  goToDetails(movieId: string): void {
    this.router.navigate(['/movies', movieId]);
  }
}