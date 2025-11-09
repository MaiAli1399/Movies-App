import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MoviesService } from '../movies-service';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movie-details',
    standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './movie-details.html',
  styleUrls: ['./movie-details.css']
})
export class MovieDetailsComponent implements OnInit {
  movieId!: String | null;
  movie: any;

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
}
