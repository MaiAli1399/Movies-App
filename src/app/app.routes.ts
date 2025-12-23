import { Routes } from '@angular/router';
import { MoviesComponent } from './movies-component/movies-component';
import { MovieDetailsComponent } from './movie-details/movie-details';
import { FavoritesComponent } from './favorites/favorites.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/movies',
        pathMatch: 'full'
    },
    {
        path: 'movies',
        component: MoviesComponent
    },
    {
        path: 'movies/:id',
        component: MovieDetailsComponent
    },
    {
        path: 'favorites',
        component: FavoritesComponent
    },
];