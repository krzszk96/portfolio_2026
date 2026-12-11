import { describe, it, expect, beforeEach } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Navbar } from './navbar.component';

describe('Navbar mobile menu', () => {
  let fixture: ComponentFixture<Navbar>;
  let element: HTMLElement;
  let burger: HTMLButtonElement;

  const menu = () => element.querySelector('#mobile-menu');

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    fixture = TestBed.createComponent(Navbar);
    element = fixture.nativeElement;
    await fixture.whenStable();
    burger = element.querySelector('.navbar__burger')!;
  });

  it('should start closed', () => {
    expect(menu()).toBeNull();
    expect(burger.getAttribute('aria-expanded')).toBe('false');
  });

  it('should open on the burger and move focus to the first link', async () => {
    burger.click();
    await fixture.whenStable();

    expect(menu()).not.toBeNull();
    expect(burger.getAttribute('aria-expanded')).toBe('true');
    expect(document.activeElement).toBe(element.querySelector('.navbar__menu-link'));
  });

  it('should close when a link is chosen', async () => {
    burger.click();
    await fixture.whenStable();
    element.querySelector<HTMLAnchorElement>('.navbar__menu-link')!.click();
    await fixture.whenStable();

    expect(menu()).toBeNull();
  });

  it('should close on Escape and return focus to the burger', async () => {
    burger.click();
    await fixture.whenStable();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();

    expect(menu()).toBeNull();
    expect(burger.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(burger);
  });
});
