import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CopyEmail } from './copy-email.directive';

@Component({
  imports: [CopyEmail],
  template: `<a appCopyEmail="me@example.com" #mail="copyEmail">{{
    mail.copied() ? 'Email copied' : 'Email me'
  }}</a>`,
})
class Host {}

describe('CopyEmail', () => {
  let writeText: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should keep the mailto link and copy the address on click', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('a');
    link.addEventListener('click', (event) => event.preventDefault());

    expect(link.getAttribute('href')).toBe('mailto:me@example.com');

    vi.useFakeTimers();
    link.click();
    await Promise.resolve();
    fixture.detectChanges();
    expect(writeText).toHaveBeenCalledWith('me@example.com');
    expect(link.textContent?.trim()).toBe('Email copied');

    vi.advanceTimersByTime(2000);
    fixture.detectChanges();
    expect(link.textContent?.trim()).toBe('Email me');
  });
});
