import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private readonly STORAGE_KEY = 'favorite_movies';
  private favoritesSubject: BehaviorSubject<any[]>;
  public favorites$: Observable<any[]>;

  constructor() {
    const storedFavorites = this.loadFromLocalStorage();
    this.favoritesSubject = new BehaviorSubject<any[]>(storedFavorites);
    this.favorites$ = this.favoritesSubject.asObservable();
  }

  private loadFromLocalStorage(): any[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error loading favorites from localStorage:', error);
      return [];
    }
  }

  private saveToLocalStorage(favorites: any[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error('Error saving favorites to localStorage:', error);
    }
  }

  addFavorite(movie: any): void {
    const currentFavorites = this.favoritesSubject.value;
    const isAlreadyFavorite = currentFavorites.some(m => m.id === movie.id);

    if (!isAlreadyFavorite) {
      const updatedFavorites = [...currentFavorites, movie];
      this.favoritesSubject.next(updatedFavorites);
      this.saveToLocalStorage(updatedFavorites);
    }
  }

  removeFavorite(movieId: string): void {
    const currentFavorites = this.favoritesSubject.value;
    const updatedFavorites = currentFavorites.filter(m => m.id !== movieId);
    this.favoritesSubject.next(updatedFavorites);
    this.saveToLocalStorage(updatedFavorites);
  }

  isFavorite(movieId: string): boolean {
    return this.favoritesSubject.value.some(m => m.id === movieId);
  }

  getFavorites(): any[] {
    return this.favoritesSubject.value;
  }

  toggleFavorite(movie: any): void {
    if (this.isFavorite(movie.id)) {
      this.removeFavorite(movie.id);
    } else {
      this.addFavorite(movie);
    }
  }
}