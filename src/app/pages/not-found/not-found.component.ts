import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { GlowField } from '../../shared/components/glow-field/glow-field.component';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, GlowField],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {
  private router = inject(Router);

  protected path() {
    return this.router.url.split(/[?#]/)[0] || '/does-not-exist';
  }
}
