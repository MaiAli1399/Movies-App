import { Routes } from '@angular/router';
import { MoviesComponent } from './movies-component/movies-component';
import { MovieDetailsComponent } from './movie-details/movie-details';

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
];