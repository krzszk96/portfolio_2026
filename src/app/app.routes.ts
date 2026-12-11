import { Routes } from '@angular/router';
import { DEFAULT_TITLE } from './shared/services/seo.service';

// Keep the paths in sync with APP_ROUTES in infrastructure/cloudformation.yaml and public/sitemap.xml.
export const routes: Routes = [
  {
    path: '',
    title: DEFAULT_TITLE,
    data: {
      description:
        'Front-end developer with 4+ years of Angular on the lot.com booking engine, plus serverless AWS ' +
        'back ends. Accessible by default, measured in production.',
    },
    loadComponent: () => import('./pages/overview/overview.component').then((m) => m.Overview),
  },
  {
    path: 'experience',
    title: 'Experience — Krzysztof Szkudlarek',
    data: {
      description:
        'Four years building and maintaining the lot.com booking engine at LOT Polish Airlines, and a ' +
        'serverless order management system on AWS for Lincoms.',
    },
    loadComponent: () =>
      import('./pages/experience-page/experience-page.component').then((m) => m.ExperiencePage),
  },
  {
    path: 'projects',
    title: 'Projects — Krzysztof Szkudlarek',
    data: {
      description:
        'The lot.com booking engine, LOT Shop&More, a serverless OMS on AWS, and solo products built end to ' +
        'end with Angular 21, Stripe and AWS SAM.',
    },
    loadComponent: () =>
      import('./pages/projects-page/projects-page.component').then((m) => m.ProjectsPage),
  },
  {
    path: '**',
    title: 'Page not found — Krzysztof Szkudlarek',
    loadComponent: () => import('./pages/not-found/not-found.component').then((m) => m.NotFound),
  },
];
