import {
  Component,
  ChangeDetectionStrategy,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Icon } from '../../shared/components/icon/icon.component';
import { DownloadLink } from '../../shared/data/portfolio.model';
import { CopyEmail } from '../../shared/directives/copy-email.directive';
import { PortfolioService } from '../../shared/services/portfolio.service';

interface NavTab {
  path: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, CopyEmail, Icon],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeMenuAndFocusBurger()',
  },
})
export class Navbar {
  private injector = inject(Injector);
  private data = toSignal(inject(PortfolioService).load());
  private burger = viewChild.required<ElementRef<HTMLButtonElement>>('burger');
  private mobileLinks = viewChildren<ElementRef<HTMLAnchorElement>>('mobileLink');

  readonly tabs: NavTab[] = [
    { path: '/', label: 'Overview', icon: 'book' },
    { path: '/experience', label: 'Experience', icon: 'table' },
    { path: '/projects', label: 'Projects', icon: 'repo' },
  ];

  readonly email = computed<string | undefined>(() => this.data()?.contact.email);
  readonly cv = computed<DownloadLink | undefined>(() => this.data()?.contact.cv);
  readonly menuOpen = signal(false);

  toggleMenu() {
    if (this.menuOpen()) {
      this.closeMenu();
      return;
    }
    this.menuOpen.set(true);
    afterNextRender(() => this.mobileLinks()[0]?.nativeElement.focus(), {
      injector: this.injector,
    });
  }

  closeMenu() {
    this.menuOpen.set(false);
  }

  closeMenuAndFocusBurger() {
    if (!this.menuOpen()) return;
    this.closeMenu();
    this.burger().nativeElement.focus();
  }
}
