import {ChangeDetectionStrategy, Component, afterNextRender} from '@angular/core';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  constructor() {
    afterNextRender(() => {
      if (typeof window !== 'undefined' && !window.location.pathname.endsWith('site.html')) {
        window.location.replace('/site.html' + window.location.hash);
      }
    });
  }
}
