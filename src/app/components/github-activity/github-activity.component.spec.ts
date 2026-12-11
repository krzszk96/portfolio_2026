import { describe, it, expect, beforeEach } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { GithubActivity } from './github-activity.component';
import { GitHubContributionResponse, GithubService } from '../../shared/services/github.service';

describe('GithubActivity', () => {
  let response: Subject<GitHubContributionResponse>;
  let fixture: ComponentFixture<GithubActivity>;
  let element: HTMLElement;

  beforeEach(async () => {
    response = new Subject();
    TestBed.configureTestingModule({
      providers: [{ provide: GithubService, useValue: { getContributions: () => response } }],
    });
    fixture = TestBed.createComponent(GithubActivity);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should show a spinner while the contributions load', () => {
    expect(element.querySelector('app-spinner')).not.toBeNull();
    expect(element.querySelector('.activity')).toBeNull();
  });

  it('should show an alert when the request fails', async () => {
    response.error(new Error('Network error'));
    await fixture.whenStable();

    expect(element.querySelector('app-spinner')).toBeNull();
    expect(element.querySelector('[role="alert"]')?.textContent).toContain(
      'Unable to load GitHub contributions',
    );
  });

  it('should render the total and one cell per day once the data arrives', async () => {
    response.next({
      total: { lastYear: 7 },
      contributions: [
        { date: '2026-12-06', count: 3, level: 2 },
        { date: '2026-12-07', count: 4, level: 3 },
      ],
    });
    await fixture.whenStable();

    expect(element.querySelector('app-spinner')).toBeNull();
    expect(element.querySelector('.activity__total')?.textContent?.trim()).toBe('7');
    expect(
      element.querySelectorAll(
        '.activity__grid .activity__cell--level-2, .activity__grid .activity__cell--level-3',
      ).length,
    ).toBe(2);
  });
});
