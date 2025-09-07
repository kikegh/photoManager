import { Routes } from '@angular/router';
import { PhotoGallery } from './components/photo-gallery/photo-gallery';

export const routes: Routes = [
  { path: '', redirectTo: '/gallery', pathMatch: 'full' },
  { path: 'gallery', component: PhotoGallery },
];
