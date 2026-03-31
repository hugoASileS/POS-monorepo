import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { importProvidersFrom } from '@angular/core';

import { VERTICAL_CONFIG } from '@pos/config/feature-flags';
import { farmaciaConfig } from '@pos/config/feature-flags';
import { environment } from '../environments/environment';
import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { spinnerInterceptor } from './core/interceptors/spinner.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideAnimations(),
    provideHttpClient(
      withInterceptors([authInterceptor, spinnerInterceptor])
    ),
    importProvidersFrom(BsDatepickerModule.forRoot()),

    // Inyecta la configuración de la vertical Farmacia
    {
      provide: VERTICAL_CONFIG,
      useValue: environment.vertical ?? farmaciaConfig,
    },
  ],
};
