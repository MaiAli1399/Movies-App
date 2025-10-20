import { CommonModule } from '@angular/common';
import { Component, OnInit,inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { RouterModule } from '@angular/router';
import { MoviesService } from '../movies-service';

@Component({
  selector: 'app-movies-component',
  imports: [RouterModule, FormsModule, CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule],
  templateUrl: './movies-component.html',
  styleUrl: './movies-component.css'
})
export class MoviesComponent implements OnInit {
  private moviesService = inject(MoviesService);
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
}
