import { Routes } from '@angular/router';
import { CharactersComponent } from './components/characters/characters.component';
import { MoviesComponent } from './components/movies/movies.component';
import { ChaptersComponent } from './components/chapters/chapters.component';
import { MainComponent } from './components/main/main.component';

export const routes: Routes = [
  {
    path: '', // Ruta vacía
    redirectTo: 'main', // redirige a la ruta /main
    pathMatch: 'full', // indica que al ruta debe coincidir completamente
},
{
  path: 'main',
  component: MainComponent // muestras el MainComponent
},
  { 
    path: 'characters', 
    component: CharactersComponent },
  { path: 'movies', 
    component: MoviesComponent },
  { path: 'chapters', 
    component: ChaptersComponent },
  
];