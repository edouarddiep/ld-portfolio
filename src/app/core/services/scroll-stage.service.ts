import { DOCUMENT, DestroyRef, Injectable, inject, signal } from '@angular/core';

export type StagePhase = 'portrait' | 'shift' | 'text';

const STAGE_RATIO = 0.9;
const SCROLL_DAMPING = 0.14;
const POINTER_DAMPING = 0.055;
const EPSILON = 0.0004;

@Injectable({ providedIn: 'root' })
export class ScrollStageService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  private readonly root = this.document.documentElement;
  private readonly reducedMotion = this.document.defaultView?.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  private targetProgress = 0;
  private targetPointer = { x: 0, y: 0 };
  private current = { progress: 0, x: 0, y: 0 };
  private frameId = 0;
  private running = false;

  readonly phase = signal<StagePhase>('portrait');
  readonly lifted = signal(false);

  start(): void {
    const view = this.document.defaultView;
    if (!view) {
      return;
    }

    const onScroll = (): void => {
      this.measure(view);
      this.request();
    };
    const onPointerMove = (event: PointerEvent): void => {
      if (this.isReduced()) {
        return;
      }
      this.targetPointer = {
        x: (event.clientX / view.innerWidth - 0.5) * 2,
        y: (event.clientY / view.innerHeight - 0.5) * 2
      };
      this.request();
    };

    view.addEventListener('scroll', onScroll, { passive: true });
    view.addEventListener('resize', onScroll, { passive: true });
    view.addEventListener('pointermove', onPointerMove, { passive: true });

    this.destroyRef.onDestroy(() => {
      view.removeEventListener('scroll', onScroll);
      view.removeEventListener('resize', onScroll);
      view.removeEventListener('pointermove', onPointerMove);
      view.cancelAnimationFrame(this.frameId);
    });

    onScroll();
  }

  private measure(view: Window): void {
    this.targetProgress = clamp(view.scrollY / (view.innerHeight * STAGE_RATIO), 0, 1);
  }

  private request(): void {
    if (this.running) {
      return;
    }
    this.running = true;
    this.frameId = this.document.defaultView!.requestAnimationFrame(() => this.tick());
  }

  private tick(): void {
    this.running = false;

    const reduced = this.isReduced();
    const scrollEase = reduced ? 1 : SCROLL_DAMPING;
    const pointerEase = reduced ? 1 : POINTER_DAMPING;

    this.current = {
      progress: lerp(this.current.progress, this.targetProgress, scrollEase),
      x: lerp(this.current.x, this.targetPointer.x, pointerEase),
      y: lerp(this.current.y, this.targetPointer.y, pointerEase)
    };

    this.paint();
    this.publish();

    if (this.isSettling()) {
      this.request();
    }
  }

  private paint(): void {
    const { progress, x, y } = this.current;
    this.root.style.setProperty('--p', progress.toFixed(4));
    this.root.style.setProperty('--mx', x.toFixed(3));
    this.root.style.setProperty('--my', y.toFixed(3));
  }

  private publish(): void {
    const { progress } = this.current;
    const phase: StagePhase = progress < 0.3 ? 'portrait' : progress < 0.72 ? 'shift' : 'text';

    if (this.phase() !== phase) {
      this.phase.set(phase);
    }

    const lifted = progress > 0.08;
    if (this.lifted() !== lifted) {
      this.lifted.set(lifted);
    }
  }

  private isSettling(): boolean {
    return (
      Math.abs(this.targetProgress - this.current.progress) > EPSILON ||
      Math.abs(this.targetPointer.x - this.current.x) > EPSILON ||
      Math.abs(this.targetPointer.y - this.current.y) > EPSILON
    );
  }

  private isReduced(): boolean {
    return this.reducedMotion?.matches ?? false;
  }
}

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

const lerp = (from: number, to: number, ease: number): number => from + (to - from) * ease;
