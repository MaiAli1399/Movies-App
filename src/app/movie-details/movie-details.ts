import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MoviesService } from '../movies-service';
import { FavoritesService } from '../favorites.service';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movie-details',
    standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './movie-details.html',
  styleUrls: ['./movie-details.css']
})
export class MovieDetailsComponent implements OnInit {
  movieId!: String | null;
  movie: any;
  private favoritesService = inject(FavoritesService);

  constructor(
    private ActivatedRoute: ActivatedRoute,
    private moviesService: MoviesService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
     this.ActivatedRoute.paramMap.subscribe(params => {
      this.movieId = params.get('id');
    if (this.movieId) {
      this.moviesService.getMovieById(this.movieId).subscribe(movie => {
        this.movie = movie;
        this.cdr.markForCheck();
      });
    }
  } );
}

backToMovies(){
    this.router.navigate(['/movies']);
}

toggleFavorite() {
  if (this.movie) {
    this.favoritesService.toggleFavorite(this.movie);
  }
}

isFavorite(): boolean {
  return this.movie ? this.favoritesService.isFavorite(this.movie.id) : false;
}
}