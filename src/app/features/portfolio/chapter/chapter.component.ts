import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RevealDirective } from '../../../core/directives/reveal.directive';

@Component({
  selector: 'section[appChapter]',
  imports: [RevealDirective],
  templateUrl: './chapter.component.html',
  styleUrl: './chapter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'chapter',
    '[attr.id]': 'chapterId()',
    '[attr.data-chapter-id]': 'chapterId()',
    '[attr.aria-labelledby]': 'headingId()'
  }
})
export class ChapterComponent {
  readonly chapterId = input.required<string>({ alias: 'appChapter' });
  readonly index = input.required<string>();
  readonly heading = input.required<string>();

  readonly headingId = computed(() => `${this.chapterId()}-title`);
}
