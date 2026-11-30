import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'chat', title: 'Ask Bharath', loadComponent: () => import('./chat/chat-page.component').then(m => m.ChatPageComponent) },
  { path: '', pathMatch: 'full', title: 'Bharath Kotturi | Java & Angular Developer', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'projects', title: 'Projects | Bharath Kotturi', loadComponent: () => import('./pages/projects/projects.component').then(m => m.ProjectsComponent) },
  { path: 'projects/kallos-galleria', title: 'Kallos Galleria | Bharath Kotturi', loadComponent: () => import('./pages/projects/kallos-galleria.component').then(m => m.KallosGalleriaComponent) },
  { path: 'about', title: 'About | Bharath Kotturi', loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent) },
  { path: '**', redirectTo: '' },
];
