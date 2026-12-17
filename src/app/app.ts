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
        const repoBase = '/Owais-Mansour/';
        const pathname = window.location.pathname || '/';
        const baseEl = document.querySelector('base');
        const baseHref = baseEl?.getAttribute('href') || '';
        let basePath = '/';
        if (baseHref.startsWith('/') && baseHref !== '/') {
          basePath = baseHref.endsWith('/') ? baseHref : `${baseHref}/`;
        } else if (pathname === '/Owais-Mansour' || pathname.startsWith(repoBase)) {
          basePath = repoBase;
        }
        let hash = window.location.hash;
        if (!hash && pathname.startsWith(basePath)) {
          const rest = pathname.slice(basePath.length).replace(/^\/+|\/+$/g, '');
          if (rest && rest !== 'index.html' && rest !== 'index.csr.html') {
            hash = `#/${rest}${window.location.search}`;
          }
        }
        window.location.replace(`${basePath}site.html${hash}`);
      }
    });
  }
}
