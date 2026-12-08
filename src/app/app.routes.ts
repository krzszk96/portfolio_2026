import { Routes } from '@angular/router';

// Keep the paths in sync with APP_ROUTES in infrastructure/cloudformation.yaml and public/sitemap.xml.
export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/overview/overview.component').then(m => m.Overview) },
  { path: 'experience', loadComponent: () => import('./pages/experience-page/experience-page.component').then(m => m.ExperiencePage) },
  { path: 'projects', loadComponent: () => import('./pages/projects-page/projects-page.component').then(m => m.ProjectsPage) },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFound) }
];
