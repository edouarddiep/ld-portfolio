import {
  DestroyRef,
  Directive,
  ElementRef,
  afterNextRender,
  inject,
  input
} from '@angular/core';

@Directive({
  selector: '[appReveal]',
  host: {
    class: 'reveal',
    '[style.--reveal-delay]': 'appRevealDelay() + "ms"'
  }
})
export class RevealDirective {
  readonly appRevealDelay = input(0);
  readonly appRevealThreshold = input(0.18);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.observe());
  }

  private observe(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.host.classList.add('is-revealed');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) =>
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry) => {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }),
      { threshold: this.appRevealThreshold(), rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(this.host);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
