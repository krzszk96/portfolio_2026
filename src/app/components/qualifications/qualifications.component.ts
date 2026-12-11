import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Icon } from '../../shared/components/icon/icon.component';
import { SectionHeading } from '../../shared/components/section-heading/section-heading.component';
import { Spinner } from '../../shared/components/spinner/spinner.component';
import { Window } from '../../shared/components/window/window.component';
import { EducationIcon } from '../../shared/data/portfolio.model';
import { PortfolioService } from '../../shared/services/portfolio.service';

const EDUCATION_ICONS: Record<EducationIcon, string> = {
  degree: 'graduation',
  language: 'translate',
};

@Component({
  selector: 'app-qualifications',
  imports: [Icon, SectionHeading, Spinner, Window],
  templateUrl: './qualifications.component.html',
  styleUrl: './qualifications.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Qualifications {
  private data = toSignal(inject(PortfolioService).load());

  readonly loading = computed(() => this.data() === undefined);
  readonly certificates = computed(() => this.data()?.certificates ?? []);
  readonly education = computed(() =>
    (this.data()?.education ?? []).map((item) => ({
      ...item,
      iconName: EDUCATION_ICONS[item.icon],
    })),
  );
}
