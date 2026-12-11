import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { Component, DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { TitleStrategy, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { DEFAULT_TITLE, SeoService } from './seo.service';

@Component({ template: '' })
class Blank {}

describe('SeoService', () => {
  let harness: RouterTestingHarness;
  let canonical: HTMLLinkElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '', component: Blank },
          {
            path: 'projects',
            title: 'Projects — Test',
            data: { description: 'All projects.' },
            component: Blank,
          },
        ]),
        { provide: TitleStrategy, useClass: SeoService },
      ],
    });
    canonical = TestBed.inject(DOCUMENT).createElement('link');
    canonical.rel = 'canonical';
    TestBed.inject(DOCUMENT).head.appendChild(canonical);
    harness = await RouterTestingHarness.create();
  });

  afterEach(() => canonical.remove());

  it('should set the title, description, canonical and social tags from the route', async () => {
    await harness.navigateByUrl('/projects#serverless-oms');
    const meta = TestBed.inject(Meta);

    expect(TestBed.inject(Title).getTitle()).toBe('Projects — Test');
    expect(meta.getTag('name="description"')?.content).toBe('All projects.');
    expect(meta.getTag('property="og:title"')?.content).toBe('Projects — Test');
    expect(meta.getTag('property="og:url"')?.content).toBe('https://www.krzszk.pl/projects');
    expect(canonical.getAttribute('href')).toBe('https://www.krzszk.pl/projects');
  });

  it('should fall back to the default title', async () => {
    await harness.navigateByUrl('/');

    expect(TestBed.inject(Title).getTitle()).toBe(DEFAULT_TITLE);
    expect(canonical.getAttribute('href')).toBe('https://www.krzszk.pl/');
  });
});
