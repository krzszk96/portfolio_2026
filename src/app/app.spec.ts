import { describe, it, expect, beforeEach } from 'vitest';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { App } from './app';

@Component({ template: '<p>Projects</p>' })
class Blank {}

describe('App skip link', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'projects', component: Blank }])],
    });
  });

  it('should move focus to the main content without leaving the page', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/projects');
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    element.querySelector<HTMLAnchorElement>('.layout__skip-link')!.click();
    await fixture.whenStable();

    expect(router.url).toBe('/projects');
    expect(document.activeElement).toBe(element.querySelector('main'));
  });
});
