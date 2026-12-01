import { Routes } from '@angular/router';
import pages from './seo-pages.json';

export const routes: Routes = [
  { path: 'chat', title: pages['chat'].title, data: { description: pages['chat'].description }, loadComponent: () => import('./chat/chat-page.component').then(m => m.ChatPageComponent) },
  { path: '', pathMatch: 'full', title: pages[''].title, data: { description: pages[''].description }, loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'projects', title: pages['projects'].title, data: { description: pages['projects'].description }, loadComponent: () => import('./pages/projects/projects.component').then(m => m.ProjectsComponent) },
  { path: 'about', title: pages['about'].title, data: { description: pages['about'].description }, loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent) },
  { path: '**', redirectTo: '' },
];
