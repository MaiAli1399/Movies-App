import { CommonModule } from '@angular/common';
import { Component, OnInit,inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { MoviesService } from '../movies-service';
import { FavoritesService } from '../favorites.service';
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
  movies: any[] = [];
  directors: string[] = [];

  userForm = new FormGroup({
    movie: new FormControl('', { nonNullable: true, validators: [Validators.pattern(/^[A-Za-z\s]*$/)]}),
    director: new FormControl('', { nonNullable: true }),
  });

  submitForm() {
    this.callApi();
  }

  ngOnInit(): void {
    this.loadDirectors();
    this.submitForm();
  }

  loadDirectors() {
    this.moviesService.getAllMovies().subscribe({
      next: (data: any[]) => {
        const uniqueDirectors = [...new Set(data.map((movie: any) => movie.director))];
        this.directors = uniqueDirectors.filter((d): d is string => !!d) as string[];
      },
      error: (err: any) => {
        console.error('Error loading directors:', err);
      }
    });
  }

  callApi() {
    const movieName = this.userForm.controls['movie'].value;
    const director = this.userForm.controls['director'].value;

    this.moviesService.getMovie(movieName, director).subscribe({
      next: (data) => {
        this.movies = data;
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
