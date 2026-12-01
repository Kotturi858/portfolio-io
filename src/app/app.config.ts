import { ApplicationConfig, DOCUMENT, inject, Injectable, provideZoneChangeDetection } from '@angular/core';
import { DefaultTitleStrategy, provideRouter, RouterStateSnapshot, TitleStrategy, withInMemoryScrolling } from '@angular/router';
import { Meta } from '@angular/platform-browser';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient } from '@angular/common/http';

@Injectable()
class PortfolioTitleStrategy extends DefaultTitleStrategy {
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(state: RouterStateSnapshot): void {
    super.updateTitle(state);
    const route = state.root.firstChild;
    if (!route) return;
    const path = route.routeConfig?.path ?? '';
    this.meta.updateTag({ name: 'description', content: route.data['description'] });
    this.meta.updateTag({ name: 'robots', content: path === 'chat' ? 'noindex,follow' : 'index,follow' });
    const canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]') ?? this.document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = 'https://kotturi.netlify.app/' + path;
    if (!canonical.isConnected) this.document.head.appendChild(canonical);
  }
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    { provide: TitleStrategy, useClass: PortfolioTitleStrategy },
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })),
    provideAnimationsAsync(),
    provideHttpClient(),
  ],
};

