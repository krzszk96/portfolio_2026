import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { SectionHeading } from '../../shared/components/section-heading/section-heading.component';
import { Spinner } from '../../shared/components/spinner/spinner.component';
import { Window } from '../../shared/components/window/window.component';
import { PortfolioService } from '../../shared/services/portfolio.service';
import { PackageTree, toPackageTree } from './skills.helper';

interface SkillWindow {
  title: string;
  tree: PackageTree;
}

@Component({
  selector: 'app-skills',
  imports: [SectionHeading, Spinner, Window],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  private data = toSignal(inject(PortfolioService).load());

  readonly loading = computed<boolean>(() => this.data() === undefined);
  readonly categories = computed<SkillWindow[]>(() =>
    (this.data()?.skills ?? []).map((category) => ({
      title: category.title,
      tree: toPackageTree(category),
    })),
  );
}
