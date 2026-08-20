import {
  DestroyRef,
  Directive,
  ElementRef,
  afterNextRender,
  inject,
  signal
} from '@angular/core';

interface ChapterBand {
  id: string;
  top: number;
  height: number;
}

@Directive({
  selector: '[appChapterSpy]',
  exportAs: 'chapterSpy'
})
export class ChapterSpyDirective {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);

  readonly activeId = signal('');
  readonly progress = signal(0);

  private bands: readonly ChapterBand[] = [];
  private frameId = 0;
  private queued = false;

  constructor() {
    afterNextRender(() => this.observe());
  }

  private observe(): void {
    const view = this.host.ownerDocument.defaultView;
    if (!view) {
      return;
    }

    const onScroll = (): void => this.request(view);
    const onResize = (): void => {
      this.measure(view);
      this.request(view);
    };

    view.addEventListener('scroll', onScroll, { passive: true });
    view.addEventListener('resize', onResize, { passive: true });

    this.destroyRef.onDestroy(() => {
      view.removeEventListener('scroll', onScroll);
      view.removeEventListener('resize', onResize);
      view.cancelAnimationFrame(this.frameId);
    });

    onResize();
  }

  // Les bandes sont mesurees une fois : les relire a chaque scroll forcerait
  // un reflow synchrone a chaque frame.
  private measure(view: Window): void {
    this.bands = Array.from(this.host.querySelectorAll<HTMLElement>('[data-chapter-id]')).map(
      (section) => {
        const box = section.getBoundingClientRect();
        return {
          id: section.getAttribute('data-chapter-id') ?? '',
          top: box.top + view.scrollY,
          height: box.height
        };
      }
    );
  }

  private request(view: Window): void {
    if (this.queued) {
      return;
    }
    this.queued = true;
    this.frameId = view.requestAnimationFrame(() => {
      this.queued = false;
      this.track(view);
    });
  }

  // La progression du rail se compte en chapitres, pas en pixels de document :
  // une section longue ne doit pas faire deborder la jauge sur la suivante.
  private track(view: Window): void {
    if (!this.bands.length) {
      return;
    }

    const probe = view.scrollY + view.innerHeight * 0.5;
    const last = this.bands.length - 1;
    let index = 0;
    let within = 0;

    // En bas de document la sonde ne peut plus atteindre le centre du dernier
    // chapitre : sans ce cas la jauge n'irait jamais au bout.
    const atBottom =
      view.scrollY + view.innerHeight >= this.host.ownerDocument.documentElement.scrollHeight - 2;

    if (atBottom || probe >= this.bands[last].top + this.bands[last].height) {
      index = last;
      within = 1;
    } else {
      index = this.bands.reduce(
        (found: number, band: ChapterBand, position: number) =>
          probe >= band.top ? position : found,
        0
      );
      const band = this.bands[index];
      within = band.height ? clamp((probe - band.top) / band.height, 0, 1) : 0;
    }

    this.activeId.set(this.bands[index].id);
    this.progress.set((index + within) / this.bands.length);
  }
}

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);
