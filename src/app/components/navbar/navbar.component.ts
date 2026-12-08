import {
  Component,
  ChangeDetectionStrategy,
  ElementRef,
  Injector,
  afterNextRender,
  inject,
  signal,
  viewChild
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeMenuAndFocusBurger()'
  }
})
export class Navbar {
  private injector = inject(Injector);
  private burger = viewChild.required<ElementRef<HTMLButtonElement>>('burger');
  private firstMobileLink = viewChild<ElementRef<HTMLAnchorElement>>('firstMobileLink');

  menuOpen = signal(false);

  toggleMenu() {
    if (this.menuOpen()) {
      this.closeMenu();
      return;
    }
    this.menuOpen.set(true);
    afterNextRender(() => this.firstMobileLink()?.nativeElement.focus(), { injector: this.injector });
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
