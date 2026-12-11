import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Projects } from './projects.component';
import { PORTFOLIO_DATA } from '../../shared/data/portfolio.data';

describe('Projects', () => {
  let element: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Projects);
    await fixture.whenStable();
    element = fixture.nativeElement;
  });

  it('should render a card for every project in the data, grouped as work and personal', () => {
    const groups = [...element.querySelectorAll('.projects__group')].map((g) =>
      g.textContent?.trim(),
    );
    const titles = [...element.querySelectorAll('.projects__title')].map((t) =>
      t.textContent?.trim(),
    );
    const all = [...PORTFOLIO_DATA.projects.work, ...PORTFOLIO_DATA.projects.personal];

    expect(groups).toEqual(['work/', 'personal/']);
    expect(titles).toEqual(all.map((p) => p.title));
  });

  it('should link to the source when there is one, otherwise to the live site', () => {
    const links = [...element.querySelectorAll<HTMLAnchorElement>('.projects__link')].map((a) =>
      a.getAttribute('href'),
    );
    const all = [...PORTFOLIO_DATA.projects.work, ...PORTFOLIO_DATA.projects.personal];

    expect(links).toEqual(all.map((p) => p.sourceLink ?? p.webLink));
  });
});
