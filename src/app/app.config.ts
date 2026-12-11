import {
  ApplicationConfig,
  DOCUMENT,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { provideClientHydration } from '@angular/platform-browser';
import { TitleStrategy, provideRouter, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';
import { SeoService } from './shared/services/seo.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideClientHydration(),
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
    ),
    { provide: TitleStrategy, useClass: SeoService },
    provideAppInitializer(() => {
      // The router scrolls with window.scrollTo, which ignores CSS scroll-padding; reuse it as the offset.
      const document = inject(DOCUMENT);
      inject(ViewportScroller).setOffset(() => {
        const padding = document.defaultView?.getComputedStyle(
          document.documentElement,
        ).scrollPaddingTop;
        return [0, parseFloat(padding ?? '') || 0];
      });
    }),
  ],
};
