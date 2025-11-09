import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MoviesService {
  private apiUrl = 'https://ghibliapi.vercel.app/films';
  private http = inject(HttpClient);

  getAllMovies(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getMovie(movieName: string, director: string = ''): Observable<any> {
    if (!movieName && !director) {
      return this.http.get<any[]>(this.apiUrl);
    }
    else {
      let params = new HttpParams();
      if (movieName) {
        params=params.set('title', movieName)
      }
      if (director) {
        params=params.set('director', director);

      }
      return this.http.get(this.apiUrl, { params });
    }
  }

  getMovieById(id: String): Observable<any> {
    return this.http.get<any[]>(`${this.apiUrl}/${id}`);
  }
}