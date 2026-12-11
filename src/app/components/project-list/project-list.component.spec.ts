import { describe, it, expect, beforeEach } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectList } from './project-list.component';
import { PORTFOLIO_DATA } from '../../shared/data/portfolio.data';

describe('ProjectList', () => {
  let fixture: ComponentFixture<ProjectList>;

  const element = (): HTMLElement => fixture.nativeElement;
  const caseCount = () => element().querySelectorAll('app-project-case').length;
  const filterButton = (label: string) =>
    [...element().querySelectorAll<HTMLButtonElement>('.project-list__filter')].find((b) =>
      b.textContent?.includes(label),
    )!;

  beforeEach(async () => {
    fixture = TestBed.createComponent(ProjectList);
    await fixture.whenStable();
  });

  it('should render every project and count them per filter', () => {
    const { work, personal } = PORTFOLIO_DATA.projects;

    expect(caseCount()).toBe(work.length + personal.length);
    expect(filterButton('All').textContent).toContain(String(work.length + personal.length));
    expect(filterButton('Work').textContent).toContain(String(work.length));
    expect(filterButton('Personal').textContent).toContain(String(personal.length));
  });

  it('should show only the chosen group and mark its filter as pressed', async () => {
    filterButton('Personal').click();
    await fixture.whenStable();

    expect(caseCount()).toBe(PORTFOLIO_DATA.projects.personal.length);
    expect(filterButton('Personal').getAttribute('aria-pressed')).toBe('true');
    expect(filterButton('All').getAttribute('aria-pressed')).toBe('false');
  });
});
