import {
  Directive,
  Input,
  OnInit,
  TemplateRef,
  ViewContainerRef,
  inject,
} from '@angular/core';
import { FeatureFlagsService } from './feature-flags.service';

/**
 * Directiva estructural para mostrar/ocultar bloques según feature flags.
 *
 * Uso en template:
 *   <div *posFeatureFlag="'control_caducidad'">
 *     Solo visible en Farmacia
 *   </div>
 *
 *   <ng-container *posFeatureFlag="'mesas_y_areas'; else sinMesas">
 *     Vista con mesas...
 *   </ng-container>
 *   <ng-template #sinMesas>Sin mesas</ng-template>
 */
@Directive({
  selector: '[posFeatureFlag]',
  standalone: true,
})
export class FeatureFlagDirective implements OnInit {
  @Input('posFeatureFlag') flagName = '';
  @Input('posFeatureFlagElse') elseTemplate?: TemplateRef<unknown>;

  private readonly templateRef = inject(TemplateRef);
  private readonly vcr = inject(ViewContainerRef);
  private readonly ff = inject(FeatureFlagsService);

  ngOnInit(): void {
    this.vcr.clear();
    if (this.ff.isEnabled(this.flagName)) {
      this.vcr.createEmbeddedView(this.templateRef);
    } else if (this.elseTemplate) {
      this.vcr.createEmbeddedView(this.elseTemplate);
    }
  }
}
