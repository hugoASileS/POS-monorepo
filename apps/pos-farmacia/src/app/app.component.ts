import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { SpinnerComponent } from './core/components/spinner/spinner.component';
import { FeatureFlagsService } from '@pos/config/feature-flags';

@Component({
  selector: 'pos-root',
  standalone: true,
  imports: [RouterOutlet, SpinnerComponent],
  template: `
    <pos-spinner />
    <router-outlet />
  `,
})
export class AppComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly ff = inject(FeatureFlagsService);

  ngOnInit(): void {
    // Aplica el tema de la vertical al arrancar
    const { colorPrimario, colorSecundario } = this.ff.metadata.tema;
    document.documentElement.style.setProperty('--primary', colorPrimario);
    document.documentElement.style.setProperty('--secondary', colorSecundario);
    document.title = this.ff.metadata.nombre;

    // Scroll to top en cada navegación
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => window.scrollTo(0, 0));
  }
}
