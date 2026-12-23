import { provideHttpClient, withInterceptors, withXhr } from '@angular/common/http';
import {
  inject,
  isDevMode,
  provideAppInitializer,
  provideZonelessChangeDetection,
} from '@angular/core';
import {
  NoPreloading,
  PreloadAllModules,
  provideRouter,
  withComponentInputBinding,
  withPreloading,
} from '@angular/router';
import { provideServiceWorker } from '@angular/service-worker';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { firstValueFrom } from 'rxjs';
import { appRoutes } from './router/app.routes';
import { ApplicationStore } from './stores/application.store';
import { LangService } from './services/lang.service';
import { initApp } from './functions/init.function';
import { intercept } from './functions/http-interceptor.function';

export const appConfig = {
  providers: [
    provideZonelessChangeDetection(),

    provideRouter(
      appRoutes,
      withComponentInputBinding(),
      withPreloading(isDevMode() ? NoPreloading : PreloadAllModules),
    ),

    /** CONSIDER TO USE HttpClientModule FOR HttpRequest */
    provideHttpClient(withXhr(), withInterceptors([intercept])),

    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
    }),

    /** CONSIDER TO USE ngx-translate FOR i18n */
    provideTranslateService({
      lang: 'en',
      fallbackLang: 'en',
      loader: provideTranslateHttpLoader({
        prefix: 'assets/i18n/',
        suffix: '.json',
      }),
    }),

    /** CONSIDER TO USE NgRx (signal based) */
    provideAppInitializer(async () => {
      const session = inject(ApplicationStore);
      const langService = inject(LangService);
      session.hydrate();
      await firstValueFrom(langService.use(session.langSelected()));
      await initApp();
    }),
  ],
};
