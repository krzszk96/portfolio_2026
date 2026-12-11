import { DOCUMENT, DestroyRef, Directive, inject, input, signal } from '@angular/core';

const RESET_MS = 2000;

// Without a mail app, a mailto link does nothing, so the click also copies the address.
@Directive({
  selector: 'a[appCopyEmail]',
  exportAs: 'copyEmail',
  host: {
    '[href]': "'mailto:' + email()",
    '(click)': 'copy()',
  },
})
export class CopyEmail {
  email = input.required<string>({ alias: 'appCopyEmail' });
  readonly copied = signal<boolean>(false);

  private clipboard = inject(DOCUMENT).defaultView?.navigator.clipboard;
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected copy() {
    this.clipboard?.writeText(this.email()).then(
      () => {
        this.copied.set(true);
        clearTimeout(this.timer);
        this.timer = setTimeout(() => this.copied.set(false), RESET_MS);
      },
      () => undefined,
    );
  }
}
