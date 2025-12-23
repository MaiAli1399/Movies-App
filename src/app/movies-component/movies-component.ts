import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatIconModule } from '@angular/material/icon';
import { FavoritesService } from '../favorites.service';
import { RouterModule } from '@angular/router';
import { MoviesService } from '../movies-service';
import { Observable, map, startWith } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movies-component',
  imports: [RouterModule, FormsModule, CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule, MatAutocompleteModule, MatIconModule],
  templateUrl: './movies-component.html',
  styleUrl: './movies-component.css'
})
export class MoviesComponent implements OnInit {
  private moviesService = inject(MoviesService);
  private favoritesService = inject(FavoritesService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  movies: any[] = [];
  directors: string[] = [];
  allMovies: any[] = [];
  filteredMovies!: Observable<any[]>;

  userForm = new FormGroup({
    movie: new FormControl('', { nonNullable: true }),
    director: new FormControl('', { nonNullable: true }),
  });

  submitForm() {
    this.callApi();
  }

  ngOnInit(): void {
    this.loadDirectors();
    this.loadAllMovies();
    this.setupAutocomplete();
    this.submitForm();
  }

  loadDirectors() {
    this.moviesService.getAllMovies().subscribe({
      next: (data: any[]) => {
        const uniqueDirectors = [...new Set(data.map((movie: any) => movie.director))];
        this.directors = uniqueDirectors.filter((d): d is string => !!d) as string[];
        // this.cdr.markForCheck();
      },
      error: (err: any) => {
        console.error('Error loading directors:', err);
      }
    });
  }

  loadAllMovies() {
    this.moviesService.getAllMovies().subscribe({
      next: (data: any[]) => {
        this.allMovies = data;
        // this.cdr.markForCheck();
      },
      error: (err: any) => {
        console.error('Error loading movies:', err);
      }
    });
  }

  setupAutocomplete() {
    this.filteredMovies = this.userForm.controls['movie'].valueChanges.pipe(
      startWith(''),
      map(value => this._filterMovies(value))
    );
  }

  private _filterMovies(value: string): any[] {
    return this.allMovies.filter(movie =>
      movie.title.toLowerCase().includes(value)
    );
  }

  displayMovieFn(movie: any): string {
    return movie?.title ? movie.title : '';
  }

  callApi() {
    const movieValue = this.userForm.controls['movie'].value;
    const movieName = typeof movieValue === 'string' ? movieValue : (movieValue as any)?.title || '';
    const director = this.userForm.controls['director'].value;

    this.moviesService.getMovie(movieName, director).subscribe({
      next: (data) => {
        this.movies = data;
        this.cdr.markForCheck();
        console.log('Response:', data);
      },
      error: (err) => {
        console.error('API Error:', err);
      }
    });
  }

  get formControls() {
    return this.userForm.controls;
  }

  goToDetails(movieId: number) {
    this.router.navigate(['/movies', movieId]);
  }

  toggleFavorite(event: Event, movie: any) {
    event.stopPropagation();
    this.favoritesService.toggleFavorite(movie);
  }

  isFavorite(movie: any): boolean {
    return this.favoritesService.isFavorite(movie.id);
  }
}
