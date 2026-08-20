import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Chapter } from '../../../core/models/profile.model';

@Component({
  selector: 'app-scroll-rail',
  templateUrl: './scroll-rail.component.html',
  styleUrl: './scroll-rail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'rail',
    '[style.--rail-progress]': 'progress()'
  }
})
export class ScrollRailComponent {
  readonly chapters = input.required<readonly Chapter[]>();
  readonly activeId = input('');
  readonly progress = input(0);
}
