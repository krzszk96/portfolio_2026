import {
  Component,
  ChangeDetectionStrategy,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { GlowGrid, cellSize, generateGlowLevels, rowCount } from './glow-field.helper';

export type GlowFieldVariant = 'hero' | 'page' | 'lost';

const GRIDS: Record<GlowFieldVariant, { desktop: GlowGrid; mobile: GlowGrid }> = {
  hero: { desktop: { cols: 44, gap: 6 }, mobile: { cols: 30, gap: 4 } },
  page: { desktop: { cols: 34, gap: 6 }, mobile: { cols: 22, gap: 4 } },
  lost: { desktop: { cols: 48, gap: 6 }, mobile: { cols: 18, gap: 4 } },
};

const SEED = 11;
const RADIUS = 3;

@Component({
  selector: 'app-glow-field',
  template: '<canvas #canvas class="glow-field__canvas"></canvas>',
  styleUrl: './glow-field.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '[class]': "'glow-field--' + variant()",
  },
})
export class GlowField {
  variant = input<GlowFieldVariant>('hero');

  private canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private view = inject(DOCUMENT).defaultView;
  private drawnSize = '';

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!this.view || !('ResizeObserver' in this.view)) return;
      const observer = new ResizeObserver(() => this.draw());
      observer.observe(this.host.nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  private draw() {
    const view = this.view;
    const canvas = this.canvas().nativeElement;
    const ctx = canvas.getContext('2d');
    if (!view || !ctx) return;

    const { width, height } = this.host.nativeElement.getBoundingClientRect();
    if (`${width}x${height}` === this.drawnSize) return;
    this.drawnSize = `${width}x${height}`;
    // The field is blurred and faded, so pixels beyond 2x are never visible.
    const ratio = Math.min(view.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const style = view.getComputedStyle(this.host.nativeElement);
    const mobileQuery = `(max-width: ${style.getPropertyValue('--glow-mobile-max').trim()})`;
    const grids = GRIDS[this.variant()];
    const grid = view.matchMedia(mobileQuery).matches ? grids.mobile : grids.desktop;
    const size = cellSize(width, grid);
    const step = size + grid.gap;
    const rows = rowCount(height, size, grid.gap);
    const top = (height - (rows * step - grid.gap)) / 2;

    const colors = [0, 1, 2, 3, 4].map((l) => style.getPropertyValue(`--glow-level-${l}`).trim());
    const glows = [0, 0, 0, 10, 16];
    const glowColors = [
      '',
      '',
      '',
      style.getPropertyValue('--glow-shadow-3'),
      style.getPropertyValue('--glow-shadow-4'),
    ];

    generateGlowLevels(grid.cols, rows, SEED).forEach((level, i) => {
      const x = (i % grid.cols) * step;
      const y = top + Math.floor(i / grid.cols) * step;
      ctx.shadowBlur = glows[level];
      ctx.shadowColor = glowColors[level] || 'transparent';
      ctx.fillStyle = colors[level];
      ctx.beginPath();
      ctx.roundRect(x, y, size, size, RADIUS);
      ctx.fill();
    });
  }
}
