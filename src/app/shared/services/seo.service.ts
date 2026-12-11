import { Injectable, DOCUMENT, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { environment } from '../../../environments/environment';

export const DEFAULT_TITLE = 'Krzysztof Szkudlarek — Front-end Developer Portfolio';

@Injectable({ providedIn: 'root' })
export class SeoService extends TitleStrategy {
  private title = inject(Title);
  private meta = inject(Meta);
  private document = inject(DOCUMENT);

  override updateTitle(snapshot: RouterStateSnapshot) {
    const title = this.buildTitle(snapshot) ?? DEFAULT_TITLE;
    const url = environment.siteUrl + snapshot.url.split(/[?#]/)[0];

    let route = snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    const description: string | undefined = route.data['description'];

    this.title.setTitle(title);
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);

    if (description) {
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:description', content: description });
      this.meta.updateTag({ name: 'twitter:description', content: description });
    }
  }
}
