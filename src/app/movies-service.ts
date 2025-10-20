import { Injectable,inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class MoviesService {
  private apiUrl = 'https://ghibliapi.vercel.app/films';
  private http = inject(HttpClient);

  getAllMovies(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getMovie(movieName: string, director: string = ''): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(films => {
        let filteredFilms = films;

        // Filter by movie name
        if (movieName && movieName.trim() !== '') {
          filteredFilms = filteredFilms.filter(film =>
            film.title.toLowerCase().includes(movieName.toLowerCase())
          );
        }

        // Filter by director
        if (director && director.trim() !== '') {
          filteredFilms = filteredFilms.filter(film =>
            film.director === director
          );
        }

        return filteredFilms;
      })
    );
  }
}
