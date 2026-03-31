import { ApplicationConfig, provideZoneChangeDetection, importProvidersFrom } from '@angular/core';
import { provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { VERTICAL_CONFIG, ferreteriaConfig } from '@pos/config/feature-flags';
import { environment } from '../environments/environment';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter([], withPreloading(PreloadAllModules)),
    provideAnimations(),
    provideHttpClient(),
    importProvidersFrom(BsDatepickerModule.forRoot()),
    {
      provide: VERTICAL_CONFIG,
      useValue: environment.vertical ?? ferreteriaConfig,
    },
  ],
};
