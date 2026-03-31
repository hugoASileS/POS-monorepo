import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FeatureFlagsService } from '@pos/config/feature-flags';

@Component({
  selector: 'pos-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class AppComponent implements OnInit {
  private readonly ff = inject(FeatureFlagsService);

  ngOnInit(): void {
    const { colorPrimario, colorSecundario } = this.ff.metadata.tema;
    document.documentElement.style.setProperty('--primary', colorPrimario);
    document.documentElement.style.setProperty('--secondary', colorSecundario);
    document.title = this.ff.metadata.nombre;
  }
}
